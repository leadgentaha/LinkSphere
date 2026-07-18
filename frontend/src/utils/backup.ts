import JSZip from 'jszip';
import { usePeopleStore } from '../stores/peopleStore';
import { useSettingsStore } from '../stores/settingsStore';
import { useGraphStore } from '../stores/graphStore';

export interface BackupData {
  version: number;
  exportedAt: string;
  people: ReturnType<typeof usePeopleStore.getState>['people'];
  relationships: ReturnType<typeof usePeopleStore.getState>['relationships'];
  timeline: ReturnType<typeof usePeopleStore.getState>['timeline'];
  attachments: ReturnType<typeof usePeopleStore.getState>['attachments'];
  settings: ReturnType<typeof useSettingsStore.getState>['settings'];
  graphPositions: ReturnType<typeof useGraphStore.getState>['positions'];
  backups: ReturnType<typeof useSettingsStore.getState>['backups'];
}

/**
 * Extracts base64 data from a data URL string.
 * Returns { mimeType, rawBase64 } or null if not a data URL.
 */
function parseDataUrl(dataUrl: string): { mimeType: string; rawBase64: string } | null {
  const match = dataUrl.match(/^data:(image\/(?:png|jpeg|webp|gif|bmp));base64,(.+)$/);
  if (!match) return null;
  return { mimeType: match[1], rawBase64: match[2] };
}

/**
 * Generates a safe filename for a profile picture based on person ID and extension.
 */
function getImageFilename(personId: string, mimeType: string): string {
  const ext = mimeType.split('/')[1] || 'png';
  return `${personId}.${ext}`;
}

/**
 * Exports all app data as a ZIP file and triggers a download.
 * The ZIP contains:
 *   - data.json: all structured data (people, relationships, settings, etc.)
 *   - images/ folder: all profile pictures as individual image files
 */
export async function exportBackup(
  onProgress?: (message: string) => void
): Promise<void> {
  onProgress?.('Gathering data...');

  const peopleState = usePeopleStore.getState();
  const settingsState = useSettingsStore.getState();
  const graphState = useGraphStore.getState();

  // Build the backup data object (without raw image data in JSON)
  const backupData: BackupData = {
    version: 1,
    exportedAt: new Date().toISOString(),
    people: peopleState.people,
    relationships: peopleState.relationships,
    timeline: peopleState.timeline,
    attachments: peopleState.attachments,
    settings: settingsState.settings,
    graphPositions: graphState.positions,
    backups: settingsState.backups,
  };

  onProgress?.('Creating archive...');
  const zip = new JSZip();

  // Add the JSON data
  zip.file('data.json', JSON.stringify(backupData, null, 2));

  // Collect all profile pictures that are data URLs
  const imagesFolder = zip.folder('images');
  let imageCount = 0;

  if (imagesFolder) {
    for (const person of peopleState.people) {
      if (person.profilePicture) {
        const parsed = parseDataUrl(person.profilePicture);
        if (parsed) {
          const filename = getImageFilename(person.id, parsed.mimeType);
          // Convert base64 to binary
          imagesFolder.file(filename, parsed.rawBase64, { base64: true });
          imageCount++;
        }
      }
    }
  }

  onProgress?.(`Packaging ${imageCount} images...`);

  // Generate the ZIP file
  const zipBlob = await zip.generateAsync(
    { type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } },
    (metadata) => {
      if (metadata.percent && metadata.percent % 25 === 0) {
        onProgress?.(`Compressing... ${Math.round(metadata.percent)}%`);
      }
    }
  );

  onProgress?.('Downloading...');

  // Trigger download
  const url = URL.createObjectURL(zipBlob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `linksphere-backup-${new Date().toISOString().split('T')[0]}.zip`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);

  // Cleanup
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

/**
 * Imports data from a ZIP backup file.
 * Restores all data including profile pictures.
 */
export async function importBackup(
  file: File,
  onProgress?: (message: string) => void
): Promise<void> {
  onProgress?.('Reading backup file...');

  const zip = await JSZip.loadAsync(file);

  // Read the data.json
  const dataJsonFile = zip.file('data.json');
  if (!dataJsonFile) {
    throw new Error('Invalid backup: missing data.json');
  }

  onProgress?.('Parsing data...');
  const jsonText = await dataJsonFile.async('string');
  const backupData: BackupData = JSON.parse(jsonText);

  if (!backupData.version || !backupData.people) {
    throw new Error('Invalid backup format');
  }

  onProgress?.('Restoring profile pictures...');

  // Restore profile pictures from the images folder
  const imagesFolder = zip.folder('images');
  if (imagesFolder) {
    const imageFiles: Record<string, string> = {};

    // Load all images from the ZIP
    const loadPromises: Promise<void>[] = [];
    imagesFolder.forEach((relativePath, zipEntry) => {
      if (!zipEntry.dir) {
        const personId = relativePath.replace(/\.[^.]+$/, ''); // Remove extension
        const promise = zipEntry.async('base64').then((base64Data) => {
          // Determine mime type from file extension
          const ext = relativePath.split('.').pop()?.toLowerCase() || 'png';
          const mimeType = ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg'
            : ext === 'webp' ? 'image/webp'
            : ext === 'gif' ? 'image/gif'
            : ext === 'bmp' ? 'image/bmp'
            : 'image/png';
          imageFiles[personId] = `data:${mimeType};base64,${base64Data}`;
        });
        loadPromises.push(promise);
      }
    });

    await Promise.all(loadPromises);

    // Apply images to people
    for (const person of backupData.people) {
      if (imageFiles[person.id]) {
        person.profilePicture = imageFiles[person.id];
      }
    }
  }

  onProgress?.('Restoring data...');

  // Import into stores
  const peopleState = usePeopleStore.getState();
  const settingsState = useSettingsStore.getState();
  const graphState = useGraphStore.getState();

  // Restore people data
  peopleState.people = backupData.people;
  peopleState.relationships = backupData.relationships || [];
  peopleState.timeline = backupData.timeline || [];
  peopleState.attachments = backupData.attachments || [];

  // Force rehydration by updating the persist storage
  // We need to use the set method directly
  usePeopleStore.setState({
    people: backupData.people,
    relationships: backupData.relationships || [],
    timeline: backupData.timeline || [],
    attachments: backupData.attachments || [],
  });

  // Restore settings
  if (backupData.settings) {
    settingsState.updateSettings(backupData.settings);
  }

  // Restore graph positions
  if (backupData.graphPositions) {
    graphState.setPositions(backupData.graphPositions);
  }

  // Restore backups list
  if (backupData.backups) {
    useSettingsStore.setState({ backups: backupData.backups });
  }

  onProgress?.('Done!');
}
