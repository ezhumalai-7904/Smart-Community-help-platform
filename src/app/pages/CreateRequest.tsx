import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { ArrowRight, ArrowLeft, CheckCircle2, Droplet, UtensilsCrossed, Ambulance, Home, Heart, Package } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Switch } from '../components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../components/ui/dialog';
import { toast } from 'sonner';

const requestTypes = [
  { value: 'blood', label: 'Blood Donation', icon: Droplet },
  { value: 'food', label: 'Food Assistance', icon: UtensilsCrossed },
  { value: 'ambulance', label: 'Medical Transport', icon: Ambulance },
  { value: 'shelter', label: 'Shelter', icon: Home },
  { value: 'medical', label: 'Medical Supplies', icon: Heart },
  { value: 'other', label: 'Other', icon: Package },
];

export const CreateRequest: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    type: '',
    title: '',
    description: '',
    location: '',
    contactPhone: '',
    isEmergency: false,
  });
  const [image, setImage] = useState<File | null>(null);

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };
  const handleSubmit = async () => {
    try {
      const formDataToSend = new FormData();

      formDataToSend.append("title", formData.title);
      formDataToSend.append("description", formData.description);
      formDataToSend.append("location", formData.location);
      formDataToSend.append("type", formData.type);
      formDataToSend.append("priority", formData.isEmergency ? "HIGH" : "LOW");

      if (image) {
        formDataToSend.append("image", image);
      }

      const response = await fetch('https://smart-community-backend-b5ez.onrender.com/api/requests', {
        method: 'POST',
        body: formDataToSend,
      });

      if (response.ok) {
        setShowSuccess(true);

        setTimeout(() => {
          navigate('/dashboard');
          toast.success('Request submitted successfully!');
        }, 2000);
      } else {
        toast.error('Failed to submit request');
      }
    } catch (error) {
      console.error(error);
      toast.error('Server error');
    }
  };

  const isStepValid = () => {
    if (step === 1) return formData.type !== '';
    if (step === 2) return formData.title && formData.description && formData.location;
    return true;
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Create Help Request
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
          Submit your request and connect with community volunteers
        </p>
      </motion.div>

      {/* Progress Steps */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4 shadow-sm"
      >
        <div className="flex items-center justify-between">
          {[1, 2, 3].map((stepNumber) => (
            <div key={stepNumber} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm transition-all ${step >= stepNumber
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500'
                    }`}
                >
                  {step > stepNumber ? <CheckCircle2 className="w-4 h-4" /> : stepNumber}
                </div>
                <span className="text-xs mt-1.5 text-gray-500 dark:text-gray-400">
                  {stepNumber === 1 && 'Type'}
                  {stepNumber === 2 && 'Details'}
                  {stepNumber === 3 && 'Review'}
                </span>
              </div>
              {stepNumber < 3 && (
                <div
                  className={`h-0.5 flex-1 mx-2 rounded transition-all ${step > stepNumber
                    ? 'bg-blue-600'
                    : 'bg-gray-200 dark:bg-gray-700'
                    }`}
                />
              )}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Form */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.25 }}
          className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm"
        >
          {step === 1 && (
            <div className="space-y-5">
              <h2 className="text-base font-semibold text-gray-900 dark:text-white">
                Select Request Type
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {requestTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <motion.button
                      key={type.value}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setFormData({ ...formData, type: type.value })}
                      className={`p-4 rounded-xl border-2 transition-all text-left ${formData.type === type.value
                        ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800'
                        }`}
                    >
                      <Icon
                        className={`w-5 h-5 mb-2 ${formData.type === type.value
                          ? 'text-blue-600 dark:text-blue-400'
                          : 'text-gray-500 dark:text-gray-400'
                          }`}
                      />
                      <p className="font-medium text-gray-900 dark:text-white text-sm">
                        {type.label}
                      </p>
                    </motion.button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
                <div className="flex items-center space-x-3">
                  <Switch
                    checked={formData.isEmergency}
                    onCheckedChange={(checked) =>
                      setFormData({ ...formData, isEmergency: checked })
                    }
                  />
                  <div>
                    <Label className="text-sm text-gray-900 dark:text-white font-medium">
                      Emergency Request
                    </Label>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Mark as high priority if urgent
                    </p>
                  </div>
                </div>
                {formData.isEmergency && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="px-2.5 py-1 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-xs font-medium border border-red-200 dark:border-red-800"
                  >
                    HIGH PRIORITY
                  </motion.div>
                )}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-base font-semibold text-gray-900 dark:text-white">
                Request Details
              </h2>

              <div>
                <Label htmlFor="title" className="text-sm text-gray-700 dark:text-gray-300">
                  Title *
                </Label>
                <Input
                  id="title"
                  placeholder="Brief description of your request"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="mt-1.5 h-9 text-sm bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                />
              </div>

              <div>
                <Label htmlFor="description" className="text-sm text-gray-700 dark:text-gray-300">
                  Detailed Description *
                </Label>
                <Textarea
                  id="description"
                  placeholder="Provide more details about what you need..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="mt-1.5 min-h-24 text-sm bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                />
              </div>

              <div>
                <Label htmlFor="location" className="text-sm text-gray-700 dark:text-gray-300">
                  Location *
                </Label>
                <Input
                  id="location"
                  placeholder="Street address or landmark"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="mt-1.5 h-9 text-sm bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-sm text-gray-700 dark:text-gray-300">
                  Contact Phone
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={formData.contactPhone}
                  onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                  className="mt-1.5 h-9 text-sm bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                />
              </div>
              <div>
                <Label className="text-sm text-gray-700 dark:text-gray-300">
                  Upload Proof Photo
                </Label>

                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImage(e.target.files?.[0] || null)}
                  className="mt-1.5 h-9 text-sm bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-base font-semibold text-gray-900 dark:text-white">
                Review & Confirm
              </h2>

              <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 space-y-3">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">Request Type</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                    {requestTypes.find((t) => t.value === formData.type)?.label}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">Title</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{formData.title}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">Description</p>
                  <p className="text-sm text-gray-900 dark:text-white">{formData.description}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">Location</p>
                  <p className="text-sm text-gray-900 dark:text-white">{formData.location}</p>
                </div>
                {formData.contactPhone && (
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">Contact Phone</p>
                    <p className="text-sm text-gray-900 dark:text-white">{formData.contactPhone}</p>
                  </div>
                )}
                {formData.isEmergency && (
                  <div className="pt-3 border-t border-gray-200 dark:border-gray-600">
                    <span className="px-2.5 py-1 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-xs font-medium border border-red-200 dark:border-red-800">
                      🚨 EMERGENCY REQUEST
                    </span>
                  </div>
                )}
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/50 rounded-xl p-4 text-sm text-blue-800 dark:text-blue-100">
                <p className="font-medium text-xs mb-1.5">📋 Before submitting</p>
                <ul className="space-y-1 text-xs text-blue-700 dark:text-blue-300 list-disc ml-3">
                  <li>Ensure all information is accurate</li>
                  <li>Your trust score will be visible to volunteers</li>
                  <li>You'll be notified when volunteers respond</li>
                </ul>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15 }}
        className="flex justify-between"
      >
        {step > 1 ? (
          <Button onClick={handleBack} variant="outline" size="sm" className="h-9 text-sm">
            <ArrowLeft className="w-4 h-4 mr-1.5" />
            Back
          </Button>
        ) : (
          <div />
        )}

        {step < 3 ? (
          <Button
            onClick={handleNext}
            disabled={!isStepValid()}
            size="sm"
            className="h-9 text-sm bg-blue-600 hover:bg-blue-700 text-white"
          >
            Next
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </Button>
        ) : (
          <Button
            onClick={handleSubmit}
            size="sm"
            className="h-9 text-sm bg-blue-600 hover:bg-blue-700 text-white"
          >
            Submit Request
            <CheckCircle2 className="w-4 h-4 ml-1.5" />
          </Button>
        )}
      </motion.div>

      {/* Success Modal */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="mx-auto mb-4 w-12 h-12 rounded-xl bg-green-600 flex items-center justify-center"
            >
              <CheckCircle2 className="w-6 h-6 text-white" />
            </motion.div>
            <DialogTitle className="text-center text-lg font-semibold">Request Submitted!</DialogTitle>
            <DialogDescription className="text-center text-sm">
              Your request has been successfully submitted and is now visible to volunteers in your area.
              You'll be notified when someone accepts your request.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
};
