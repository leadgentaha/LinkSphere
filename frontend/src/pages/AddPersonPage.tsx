import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { usePeopleStore } from '../stores/peopleStore';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Avatar } from '../components/ui/Avatar';
import { generateUUID } from '../utils/uuid';
import {
  User,
  ChevronLeft,
  ChevronRight,
  Check,
  Camera,
} from 'lucide-react';
import type { Person } from '../types';

const steps = ['Basic Info', 'Details', 'Categories', 'Connections'];

const defaultCategories = [
  'Family', 'Friends', 'Business', 'Clients', 'Employees',
  'Community', 'Sports', 'Gaming', 'School', 'College',
  'Organizations', 'Online',
];

export function AddPersonPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { addPerson, updatePerson, getPerson } = usePeopleStore();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Partial<Person>>({
    name: '',
    nickname: '',
    gender: undefined,
    birthday: '',
    phone: '',
    email: '',
    city: '',
    categories: [],
    tags: [],
    isFavorite: false,
    relationshipStrength: 3,
    relationshipType: 'Friend',
  });
  const [profilePic, setProfilePic] = useState<string | null>(null);

  const isEditMode = !!id;

  // Load existing person data when editing
  useEffect(() => {
    if (id) {
      const person = getPerson(id);
      if (person) {
        setFormData({
          name: person.name || '',
          nickname: person.nickname || '',
          gender: person.gender as any,
          birthday: person.birthday || '',
          phone: person.phone || '',
          email: person.email || '',
          city: person.city || '',
          categories: person.categories || [],
          tags: person.tags || [],
          isFavorite: person.isFavorite || false,
          relationshipStrength: person.relationshipStrength || 3,
          relationshipType: person.relationshipType || 'Friend',
        });
        setProfilePic(person.profilePicture || null);
      }
    }
  }, [id]); // Only depend on id, not getPerson


  const updateField = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleCategory = (cat: string) => {
    const current = formData.categories || [];
    if (current.includes(cat)) {
      updateField('categories', current.filter((c) => c !== cat));
    } else {
      updateField('categories', [...current, cat]);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setProfilePic(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    const name = formData.name?.trim();
    if (!name) return;

    if (isEditMode && id) {
      // Verify the person exists before updating
      const existingPerson = getPerson(id);
      if (!existingPerson) {
        // Person not found, create as new
        const newPerson: Person = {
          id: generateUUID(),
          name,
          nickname: formData.nickname,
          gender: formData.gender as any,
          birthday: formData.birthday || undefined,
          profilePicture: profilePic || undefined,
          phone: formData.phone,
          email: formData.email,
          city: formData.city,
          categories: formData.categories || [],
          tags: formData.tags || [],
          isFavorite: formData.isFavorite || false,
          relationshipStrength: (formData.relationshipStrength || 3) as 1|2|3|4|5,
          relationshipType: formData.relationshipType ?? 'Friend',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        addPerson(newPerson);
        navigate('/');
        return;
      }

      // Update existing person
      updatePerson(id, {
        name,
        nickname: formData.nickname,
        gender: formData.gender as any,
        birthday: formData.birthday || undefined,
        profilePicture: profilePic || undefined,
        phone: formData.phone,
        email: formData.email,
        city: formData.city,
        categories: formData.categories || [],
        tags: formData.tags || [],
        isFavorite: formData.isFavorite || false,
        relationshipStrength: (formData.relationshipStrength || 3) as 1|2|3|4|5,
        relationshipType: formData.relationshipType ?? 'Friend',
      });
      navigate(`/profile/${id}`);
    } else {
      // Create new person
      const newPerson: Person = {
        id: generateUUID(),
        name,
        nickname: formData.nickname,
        gender: formData.gender as any,
        birthday: formData.birthday || undefined,
        profilePicture: profilePic || undefined,
        phone: formData.phone,
        email: formData.email,
        city: formData.city,
        categories: formData.categories || [],
        tags: formData.tags || [],
        isFavorite: formData.isFavorite || false,
        relationshipStrength: (formData.relationshipStrength || 3) as 1|2|3|4|5,
        relationshipType: formData.relationshipType ?? 'Friend',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      addPerson(newPerson);
      navigate('/');
    }
  };


  const canProceed = () => {
    if (currentStep === 0) return (formData.name?.trim()?.length ?? 0) > 0;
    return true;
  };


  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-lg mx-auto px-4 py-6 overflow-y-auto h-full"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={() => currentStep > 0 ? setCurrentStep(currentStep - 1) : navigate(-1)}
          className="p-2 rounded-xl text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        <div className="flex items-center gap-2">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-colors ${
                index <= currentStep
                  ? 'bg-neutral-900 dark:bg-white'
                  : 'bg-neutral-200 dark:bg-neutral-700'
              }`}
            />
          ))}
        </div>
        <div className="w-10" />
      </div>

      <AnimatePresence mode="wait">
        {/* Step 1: Basic Info */}
        {currentStep === 0 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {isEditMode ? 'Edit Person' : 'Add Person'}
              </h1>
              <p className="text-neutral-500 mt-1">Start with the basics</p>
            </div>

            <div className="flex justify-center">
              <div className="relative">
                <Avatar
                  src={profilePic || undefined}
                  name={formData.name || '?'}
                  size="xl"
                />
                <label className="absolute -bottom-1 -right-1 p-1.5 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 cursor-pointer hover:bg-neutral-700 dark:hover:bg-neutral-200 transition-colors">
                  <Camera size={14} />
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </label>
              </div>
            </div>

            <Input
              label="Name *"
              placeholder="Enter full name"
              value={formData.name}
              onChange={(e) => updateField('name', e.target.value)}
              icon={<User size={16} />}
              autoFocus
            />
            <Input
              label="Nickname"
              placeholder="Optional nickname"
              value={formData.nickname || ''}
              onChange={(e) => updateField('nickname', e.target.value)}
            />
          </motion.div>
        )}

        {/* Step 2: Details */}
        {currentStep === 1 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                Details
              </h1>
              <p className="text-neutral-500 mt-1">Optional contact information</p>
            </div>

            <Input
              label="Phone"
              placeholder="+1 (555) 000-0000"
              value={formData.phone || ''}
              onChange={(e) => updateField('phone', e.target.value)}
            />
            <Input
              label="Email"
              placeholder="email@example.com"
              type="email"
              value={formData.email || ''}
              onChange={(e) => updateField('email', e.target.value)}
            />
            <Input
              label="City"
              placeholder="City"
              value={formData.city || ''}
              onChange={(e) => updateField('city', e.target.value)}
            />
            <Input
              label="Birthday"
              type="date"
              value={formData.birthday || ''}
              onChange={(e) => updateField('birthday', e.target.value)}
            />
          </motion.div>
        )}

        {/* Step 3: Categories */}
        {currentStep === 2 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                Categories
              </h1>
              <p className="text-neutral-500 mt-1">How do you know them?</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {defaultCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => toggleCategory(cat)}
                  className={`
                    px-4 py-2 rounded-xl text-sm font-medium transition-all
                    ${
                      (formData.categories || []).includes(cat)
                        ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                        : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-700'
                    }
                  `}
                >
                  {cat}
                </button>
              ))}
            </div>

            <Input
              label="Tags (comma separated)"
              placeholder="tag1, tag2, tag3"
              value={(formData.tags || []).join(', ')}
              onChange={(e) =>
                updateField(
                  'tags',
                  e.target.value.split(',').map((t) => t.trim()).filter(Boolean)
                )
              }
            />
          </motion.div>
        )}

        {/* Step 4: Connections */}
        {currentStep === 3 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                Almost Done
              </h1>
              <p className="text-neutral-500 mt-1">
                {isEditMode ? 'Update your relationship info' : 'You can add connections later from their profile'}
              </p>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                Relationship Type
              </label>
              <select
                value={formData.relationshipType}
                onChange={(e) => updateField('relationshipType', e.target.value)}
                className="w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-4 py-2.5 text-neutral-900 dark:text-neutral-100"
              >
                <option>Friend</option>
                <option>Best Friend</option>
                <option>Family</option>
                <option>Business Partner</option>
                <option>Client</option>
                <option>Employee</option>
                <option>School Friend</option>
                <option>College Friend</option>
                <option>Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                Relationship Strength
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((strength) => (
                  <button
                    key={strength}
                    onClick={() => updateField('relationshipStrength', strength)}
                    className={`
                      flex-1 py-2 rounded-xl text-sm font-medium transition-all
                      ${
                        formData.relationshipStrength === strength
                          ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                          : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-400'
                      }
                    `}
                  >
                    {strength}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-between mt-8 gap-3">
        <Button
          variant="ghost"
          onClick={() => currentStep > 0 ? setCurrentStep(currentStep - 1) : navigate(-1)}
        >
          {currentStep === 0 ? 'Cancel' : 'Back'}
        </Button>
        {currentStep < steps.length - 1 ? (
          <Button
            onClick={() => setCurrentStep(currentStep + 1)}
            disabled={!canProceed()}
            icon={<ChevronRight size={16} />}
          >
            Next
          </Button>
        ) : (
          <Button
            onClick={handleSubmit}
            disabled={!formData.name?.trim()}
            icon={<Check size={16} />}
          >
            {isEditMode ? 'Save Changes' : 'Add Person'}
          </Button>
        )}
      </div>

    </motion.div>
  );
}
