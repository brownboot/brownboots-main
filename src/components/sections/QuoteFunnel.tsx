import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ChevronRight,
    ChevronLeft,
    CheckCircle2,
    ChefHat,
    Bath,
    Construction,
    Layout,
    Droplets,
    Grid3x3,
    Layers,
    Wrench,
    Plus,
    DollarSign,
    Clock,
    MapPin,
    User,
    Mail,
    Phone,
    ArrowBigRightDash,
    ImagePlus,
    MessageSquare,
    Home,
} from 'lucide-react';
import { submitLead, uploadQuotePhoto } from '../../lib/leadSubmit';
import { trackGoogleAdsLeadConversion } from '../../lib/googleAds';
import { compressQuotePhoto } from '../../lib/photoCompress';
import { FormSubmitError } from '../shared/FormSubmitError';
import { HoneypotField, isHoneypotTriggered } from '../shared/HoneypotField';

const MAX_PHOTOS = 5;
const MAX_PHOTO_BYTES = 8 * 1024 * 1024;
const ACCEPTED_PHOTO_TYPES = new Set([
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/heic',
    'image/heif',
]);

const projectChoices = [
    { value: 'kitchen', label: 'Kitchen Remodeling', icon: <ChefHat className="w-6 h-6" /> },
    { value: 'bathroom', label: 'Bathroom Remodeling', icon: <Bath className="w-6 h-6" /> },
    { value: 'basement', label: 'Basement Remodeling', icon: <Construction className="w-6 h-6" /> },
    { value: 'trim', label: 'Trim Carpentry', icon: <Layout className="w-6 h-6" /> },
    { value: 'water-damage-restoration', label: 'Water Damage Restoration', icon: <Droplets className="w-6 h-6" /> },
    { value: 'tile', label: 'Tile Installation', icon: <Grid3x3 className="w-6 h-6" /> },
    { value: 'flooring', label: 'Flooring Installation', icon: <Layers className="w-6 h-6" /> },
    { value: 'handyman', label: 'Handyman Services', icon: <Wrench className="w-6 h-6" /> },
    { value: 'other', label: 'Something Else', icon: <Plus className="w-6 h-6" /> },
];

const timelineChoices = [
    { value: 'asap', label: 'As Soon As Possible', icon: <Clock className="w-6 h-6" /> },
    { value: '1-3-months', label: 'Within 1-3 Months', icon: <Clock className="w-6 h-6" /> },
    { value: '3-6-months', label: '3-6 Months Out', icon: <Clock className="w-6 h-6" /> },
    { value: 'planning', label: 'Just in planning stage', icon: <Clock className="w-6 h-6" /> },
];

const budgetChoices = [
    { value: 'under-10k', label: 'Under $10,000', icon: <DollarSign className="w-6 h-6" /> },
    { value: '10k-25k', label: '$10,000 - $25,000', icon: <DollarSign className="w-6 h-6" /> },
    { value: '25k-50k', label: '$25,000 - $50,000', icon: <DollarSign className="w-6 h-6" /> },
    { value: '50k-100k', label: '$50,000 - $100,000', icon: <DollarSign className="w-6 h-6" /> },
    { value: 'over-100k', label: 'Over $100,000', icon: <DollarSign className="w-6 h-6" /> },
    { value: 'not-sure', label: 'Not sure yet', icon: <DollarSign className="w-6 h-6" /> },
];

const steps = [
    {
        id: 'project-type',
        title: 'What service do you need?',
        subtitle: 'Select the primary service you need help with.',
        optional: false,
    },
    {
        id: 'description',
        title: 'Please describe the project.',
        subtitle: 'A short note about the rooms, repairs, or finish work is enough.',
        optional: false,
    },
    {
        id: 'address',
        title: "What's the project address?",
        subtitle: 'Street, city, and zip help us plan the visit.',
        optional: false,
    },
    {
        id: 'timeline',
        title: 'When would you like the work done?',
        subtitle: 'We generally respond to visits within 24-48 hours.',
        optional: false,
    },
    {
        id: 'photos',
        title: 'Can you add photos of the project?',
        subtitle: 'Optional. Images only, up to 5 photos and 8 MB each. Photos are sent with your quote request.',
        optional: true,
    },
    {
        id: 'budget',
        title: "What's your budget?",
        subtitle: 'Optional. Choose a range, pick Not sure yet, or skip this question.',
        optional: true,
    },
    {
        id: 'contact',
        title: 'Name, phone, and email',
        subtitle: 'We will use these details to follow up about your quote.',
        optional: false,
    },
    {
        id: 'heard-about',
        title: 'How did you hear about us?',
        subtitle: 'Optional. A short answer is fine.',
        optional: true,
    },
] as const;

const projectTypeValues = new Set(projectChoices.map((choice) => choice.value));

type FormState = {
    projectType: string;
    description: string;
    street: string;
    city: string;
    zip: string;
    timeline: string;
    budget: string;
    name: string;
    phone: string;
    email: string;
    heardAbout: string;
};

const emptyForm: FormState = {
    projectType: '',
    description: '',
    street: '',
    city: '',
    zip: '',
    timeline: '',
    budget: '',
    name: '',
    phone: '',
    email: '',
    heardAbout: '',
};

function isAcceptedPhoto(file: File): boolean {
    if (ACCEPTED_PHOTO_TYPES.has(file.type)) return true;
    return /\.(jpe?g|png|webp|heic|heif)$/i.test(file.name);
}

export const QuoteFunnel = () => {
    const [searchParams] = useSearchParams();
    const requestedService = searchParams.get('service');
    const preselectedService = requestedService && projectTypeValues.has(requestedService)
        ? requestedService
        : '';
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState<FormState>({
        ...emptyForm,
        projectType: preselectedService,
    });
    const [photos, setPhotos] = useState<File[]>([]);
    const [photoError, setPhotoError] = useState('');
    const [fieldError, setFieldError] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [submitError, setSubmitError] = useState(false);
    const [honeypot, setHoneypot] = useState('');

    const step = steps[currentStep];
    const progress = ((currentStep + 1) / steps.length) * 100;
    const isLastStep = currentStep === steps.length - 1;

    const photoSummary = useMemo(
        () => photos.map((file) => `${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`),
        [photos],
    );

    const updateField = (name: keyof FormState, value: string) => {
        setFormData((prev) => ({ ...prev, [name]: value }));
        setFieldError('');
    };

    const goNext = () => {
        setFieldError('');
        setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
    };

    const goBack = () => {
        setFieldError('');
        setPhotoError('');
        setCurrentStep((prev) => Math.max(prev - 1, 0));
    };

    const validateCurrentStep = (): boolean => {
        if (step.id === 'project-type' && !formData.projectType) {
            setFieldError('Please choose a service.');
            return false;
        }
        if (step.id === 'description' && !formData.description.trim()) {
            setFieldError('Please describe the project.');
            return false;
        }
        if (step.id === 'address') {
            if (!formData.street.trim() || !formData.city.trim() || !formData.zip.trim()) {
                setFieldError('Please enter the street, city, and zip.');
                return false;
            }
        }
        if (step.id === 'timeline' && !formData.timeline) {
            setFieldError('Please choose when you would like the work done.');
            return false;
        }
        if (step.id === 'contact') {
            if (!formData.name.trim() || !formData.phone.trim() || !formData.email.trim()) {
                setFieldError('Please enter your name, phone, and email.');
                return false;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
                setFieldError('Please enter a valid email address.');
                return false;
            }
        }
        return true;
    };

    const handleChoice = (field: 'projectType' | 'timeline' | 'budget', value: string) => {
        updateField(field, value);
        if (field !== 'budget' && currentStep < steps.length - 1) {
            window.setTimeout(() => setCurrentStep((prev) => prev + 1), 300);
        }
    };

    const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const selected = Array.from(event.target.files || []) as File[];
        event.target.value = '';
        if (selected.length === 0) return;

        const next = [...photos];
        for (const file of selected) {
            if (!isAcceptedPhoto(file)) {
                setPhotoError('Please choose image files only.');
                return;
            }
            if (file.size > MAX_PHOTO_BYTES) {
                setPhotoError('Each photo must be 8 MB or smaller.');
                return;
            }
            if (next.length >= MAX_PHOTOS) {
                setPhotoError('You can add up to 5 photos.');
                return;
            }
            next.push(file);
        }
        setPhotos(next);
        setPhotoError('');
    };

    const removePhoto = (index: number) => {
        setPhotos((prev) => prev.filter((_, photoIndex) => photoIndex !== index));
        setPhotoError('');
    };

    const submitForm = async (overrides?: Partial<FormState> & { photoCount?: number }) => {
        setSubmitError(false);

        if (isHoneypotTriggered(honeypot)) {
            setIsSubmitted(true);
            return;
        }

        const nextData = { ...formData, ...overrides };
        const selectedPhotos = (overrides?.photoCount ?? photos.length) > 0 ? photos : [];
        setLoading(true);
        try {
            const photoPathnames: string[] = [];
            let photoUploadFailed = false;
            for (const photo of selectedPhotos) {
                try {
                    const compressed = await compressQuotePhoto(photo);
                    photoPathnames.push(await uploadQuotePhoto(compressed));
                } catch (error) {
                    console.error(error);
                    photoUploadFailed = true;
                }
            }
            const succeeded = await submitLead({
                form: 'quote',
                name: nextData.name.trim(),
                email: nextData.email.trim(),
                phone: nextData.phone.trim(),
                projectType: nextData.projectType,
                description: nextData.description.trim(),
                street: nextData.street.trim(),
                city: nextData.city.trim(),
                zip: nextData.zip.trim(),
                timeline: nextData.timeline,
                budget: nextData.budget,
                heardAbout: nextData.heardAbout.trim(),
                photoCount: selectedPhotos.length,
                photoPathnames,
                photoUploadFailed,
            });
            if (succeeded) {
                setIsSubmitted(true);
                trackGoogleAdsLeadConversion();
            } else {
                setSubmitError(true);
            }
        } catch (error) {
            console.error(error);
            setSubmitError(true);
        } finally {
            setLoading(false);
        }
    };

    const handleContinue = (event: React.FormEvent) => {
        event.preventDefault();
        if (!validateCurrentStep()) return;
        if (isLastStep) {
            void submitForm();
            return;
        }
        goNext();
    };

    const handleSkip = () => {
        if (step.id === 'budget') updateField('budget', '');
        if (step.id === 'heard-about') updateField('heardAbout', '');
        if (step.id === 'photos') {
            setPhotos([]);
            setPhotoError('');
        }
        if (isLastStep) {
            void submitForm({ heardAbout: '', photoCount: photos.length });
            return;
        }
        goNext();
    };

    if (isSubmitted) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-2xl mx-auto bg-white rounded-[3rem] p-12 text-center shadow-2xl border border-slate-100"
            >
                <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                    <CheckCircle2 className="w-12 h-12" />
                </div>
                <h2 className="text-4xl font-display font-bold text-slate-900 mb-6 tracking-tight">Success! Your Request is In.</h2>
                <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                    Thanks, <span className="font-bold text-slate-900">{formData.name}</span>. Kyle or a team member will reach out to you within 24-48 hours.
                </p>
            </motion.div>
        );
    }

    const choiceButtons = (
        choices: { value: string; label: string; icon: React.ReactNode }[],
        field: 'projectType' | 'timeline' | 'budget',
    ) => (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {choices.map((choice) => (
                <button
                    key={choice.value}
                    type="button"
                    onClick={() => handleChoice(field, choice.value)}
                    className={`group p-5 sm:p-6 rounded-[2rem] border-2 transition-all text-left flex items-center gap-4 ${formData[field] === choice.value
                        ? 'border-primary bg-red-50 text-slate-900'
                        : 'border-slate-100 bg-white hover:border-slate-300 text-slate-600'
                        }`}
                >
                    <div className={`p-3 rounded-2xl transition-all ${formData[field] === choice.value
                        ? 'bg-primary text-white'
                        : 'bg-slate-50 text-slate-400 group-hover:bg-slate-100 group-hover:text-primary'
                        }`}>
                        {choice.icon}
                    </div>
                    <span className="font-bold text-lg">{choice.label}</span>
                </button>
            ))}
        </div>
    );

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-8 md:mb-12">
                <div className="flex justify-between items-center mb-4 text-sm font-bold text-slate-400 uppercase tracking-widest">
                    <span>Step {currentStep + 1} of {steps.length}</span>
                    <span>{Math.round(progress)}% Complete</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        className="h-full bg-primary"
                    />
                </div>
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                >
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-4 tracking-tight">
                        {step.title}
                        {step.optional ? <span className="block mt-2 text-base md:text-lg font-bold text-slate-400">Optional</span> : null}
                    </h2>
                    <p className="text-lg md:text-xl text-slate-500 mb-8 leading-relaxed">{step.subtitle}</p>

                    {step.id === 'project-type' && choiceButtons(projectChoices, 'projectType')}
                    {step.id === 'timeline' && choiceButtons(timelineChoices, 'timeline')}
                    {step.id === 'budget' && choiceButtons(budgetChoices, 'budget')}

                    {step.id === 'description' && (
                        <form onSubmit={handleContinue} className="space-y-6">
                            <div>
                                <label htmlFor="quote-description" className="block text-sm font-bold text-slate-700 mb-2">
                                    Project description
                                </label>
                                <div className="relative">
                                    <MessageSquare className="absolute left-5 top-5 w-6 h-6 text-slate-400" aria-hidden="true" />
                                    <textarea
                                        id="quote-description"
                                        name="description"
                                        required
                                        rows={5}
                                        maxLength={2000}
                                        value={formData.description}
                                        onChange={(event) => updateField('description', event.target.value)}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-3xl py-5 pl-14 pr-5 text-lg focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all"
                                    />
                                </div>
                            </div>
                            {fieldError && <p role="alert" className="text-primary font-bold">{fieldError}</p>}
                            <StepActions onBack={goBack} loading={false} continueLabel="Continue" />
                        </form>
                    )}

                    {step.id === 'address' && (
                        <form onSubmit={handleContinue} className="space-y-5">
                            <LabeledInput
                                id="quote-street"
                                label="Street"
                                icon={<Home className="w-6 h-6" />}
                                value={formData.street}
                                onChange={(value) => updateField('street', value)}
                                autoComplete="street-address"
                                required
                            />
                            <LabeledInput
                                id="quote-city"
                                label="City"
                                icon={<MapPin className="w-6 h-6" />}
                                value={formData.city}
                                onChange={(value) => updateField('city', value)}
                                autoComplete="address-level2"
                                required
                            />
                            <LabeledInput
                                id="quote-zip"
                                label="Zip"
                                icon={<MapPin className="w-6 h-6" />}
                                value={formData.zip}
                                onChange={(value) => updateField('zip', value)}
                                autoComplete="postal-code"
                                required
                            />
                            {fieldError && <p role="alert" className="text-primary font-bold">{fieldError}</p>}
                            <StepActions onBack={goBack} loading={false} continueLabel="Continue" />
                        </form>
                    )}

                    {step.id === 'photos' && (
                        <div className="space-y-5">
                            <div>
                                <label htmlFor="quote-photos" className="block text-sm font-bold text-slate-700 mb-2">
                                    Project photos <span className="font-medium text-slate-400">(optional)</span>
                                </label>
                                <label
                                    htmlFor="quote-photos"
                                    className="flex items-center justify-center gap-3 w-full bg-slate-50 border border-dashed border-slate-300 rounded-3xl py-6 px-5 text-lg font-bold text-slate-700 cursor-pointer hover:border-primary transition-all"
                                >
                                    <ImagePlus className="w-6 h-6 text-primary" aria-hidden="true" />
                                    Choose photos
                                </label>
                                <input
                                    id="quote-photos"
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.jpg,.jpeg,.png,.webp,.heic,.heif"
                                    multiple
                                    onChange={handlePhotoChange}
                                    className="sr-only"
                                />
                            </div>
                            {photoSummary.length > 0 && (
                                <ul className="space-y-2">
                                    {photoSummary.map((label, index) => (
                                        <li key={`${label}-${index}`} className="flex items-center justify-between gap-3 rounded-2xl bg-white border border-slate-200 px-4 py-3">
                                            <span className="text-slate-700 break-all">{label}</span>
                                            <button
                                                type="button"
                                                onClick={() => removePhoto(index)}
                                                className="text-sm font-bold text-primary hover:underline shrink-0"
                                            >
                                                Remove
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            )}
                            {photoError && <p role="alert" className="text-primary font-bold">{photoError}</p>}
                            <StepActions
                                onBack={goBack}
                                loading={false}
                                continueLabel="Continue"
                                onContinue={() => goNext()}
                                onSkip={handleSkip}
                            />
                        </div>
                    )}

                    {step.id === 'contact' && (
                        <form onSubmit={handleContinue} className="space-y-5">
                            <LabeledInput
                                id="quote-name"
                                label="Name"
                                icon={<User className="w-6 h-6" />}
                                value={formData.name}
                                onChange={(value) => updateField('name', value)}
                                autoComplete="name"
                                required
                            />
                            <LabeledInput
                                id="quote-phone"
                                label="Phone"
                                icon={<Phone className="w-6 h-6" />}
                                value={formData.phone}
                                onChange={(value) => updateField('phone', value)}
                                autoComplete="tel"
                                type="tel"
                                required
                            />
                            <LabeledInput
                                id="quote-email"
                                label="Email"
                                icon={<Mail className="w-6 h-6" />}
                                value={formData.email}
                                onChange={(value) => updateField('email', value)}
                                autoComplete="email"
                                type="email"
                                required
                            />
                            {fieldError && <p role="alert" className="text-primary font-bold">{fieldError}</p>}
                            <StepActions onBack={goBack} loading={false} continueLabel="Continue" />
                        </form>
                    )}

                    {step.id === 'heard-about' && (
                        <form onSubmit={handleContinue} className="relative space-y-5">
                            <HoneypotField
                                id="quote-company-website"
                                value={honeypot}
                                onChange={setHoneypot}
                            />
                            <LabeledInput
                                id="quote-heard-about"
                                label="How did you hear about us?"
                                optional
                                icon={<MessageSquare className="w-6 h-6" />}
                                value={formData.heardAbout}
                                onChange={(value) => updateField('heardAbout', value)}
                            />
                            {submitError && <FormSubmitError />}
                            <StepActions
                                onBack={goBack}
                                loading={loading}
                                continueLabel="Get My Free Quote"
                                onSkip={handleSkip}
                            />
                        </form>
                    )}

                    {(step.id === 'project-type' || step.id === 'timeline' || step.id === 'budget') && (
                        <div className="mt-8 space-y-4">
                            {fieldError && <p role="alert" className="text-primary font-bold">{fieldError}</p>}
                            {step.id === 'budget' && (
                                <StepActions
                                    onBack={goBack}
                                    loading={false}
                                    continueLabel="Continue"
                                    onContinue={() => {
                                        if (!formData.budget) {
                                            setFieldError('Choose a budget, or skip this question.');
                                            return;
                                        }
                                        goNext();
                                    }}
                                    onSkip={handleSkip}
                                />
                            )}
                            {step.id !== 'budget' && currentStep > 0 && (
                                <button
                                    type="button"
                                    onClick={goBack}
                                    className="w-full text-slate-400 font-bold hover:text-primary transition-all flex items-center justify-center gap-2"
                                >
                                    <ChevronLeft className="w-5 h-5" /> Previous Question
                                </button>
                            )}
                        </div>
                    )}
                </motion.div>
            </AnimatePresence>
        </div>
    );
};

function LabeledInput({
    id,
    label,
    value,
    onChange,
    icon,
    required = false,
    optional = false,
    type = 'text',
    autoComplete,
}: {
    id: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
    icon: React.ReactNode;
    required?: boolean;
    optional?: boolean;
    type?: string;
    autoComplete?: string;
}) {
    return (
        <div>
            <label htmlFor={id} className="block text-sm font-bold text-slate-700 mb-2">
                {label}
                {optional ? <span className="font-medium text-slate-400"> (optional)</span> : null}
            </label>
            <div className="relative">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true">
                    {icon}
                </div>
                <input
                    id={id}
                    type={type}
                    value={value}
                    required={required}
                    autoComplete={autoComplete}
                    onChange={(event) => onChange(event.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-3xl py-5 pl-14 pr-5 text-lg focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all"
                />
            </div>
        </div>
    );
}

function StepActions({
    onBack,
    loading,
    continueLabel,
    onContinue,
    onSkip,
}: {
    onBack: () => void;
    loading: boolean;
    continueLabel: string;
    onContinue?: () => void;
    onSkip?: () => void;
}) {
    return (
        <div className="space-y-3 pt-2">
            <div className="flex flex-col sm:flex-row gap-3">
                <button
                    type="button"
                    onClick={onBack}
                    className="flex-1 bg-slate-100 text-slate-600 py-5 rounded-3xl font-bold text-lg hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
                >
                    <ChevronLeft className="w-6 h-6" /> Back
                </button>
                <button
                    type={onContinue ? 'button' : 'submit'}
                    onClick={onContinue}
                    disabled={loading}
                    className="flex-[2] bg-primary text-white py-5 rounded-3xl font-bold text-lg hover:bg-red-700 transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-2"
                >
                    {loading ? 'Submitting...' : continueLabel}
                    {!loading && (continueLabel === 'Get My Free Quote' ? <ArrowBigRightDash className="w-6 h-6" /> : <ChevronRight className="w-6 h-6" />)}
                </button>
            </div>
            {onSkip && (
                <button
                    type="button"
                    onClick={onSkip}
                    disabled={loading}
                    className="w-full text-slate-500 font-bold hover:text-primary transition-all py-2"
                >
                    Skip this question
                </button>
            )}
        </div>
    );
}
