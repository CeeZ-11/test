import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  CheckCircle2,
  XCircle,
  ChevronRight,
  ChevronLeft,
  Loader2,
  Music,
  MessageSquare,
  Utensils } from
'lucide-react';
import { ProgressStepper } from '../components/ProgressStepper';
import { mockGuests } from '../utils/mockData';
import { Guest, PlusOne, MealChoice } from '../utils/types';
const steps = [
'Find Invitation',
'Attendance',
'Guests',
'Preferences',
'Extras',
'Review'];

export function RSVPFlow() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchError, setSearchError] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  // Form State
  const [guest, setGuest] = useState<Guest | null>(null);
  const [isAttending, setIsAttending] = useState<boolean | null>(null);
  const [plusOnes, setPlusOnes] = useState<PlusOne[]>([]);
  const [guestMeal, setGuestMeal] = useState<MealChoice>('');
  const [guestDietary, setGuestDietary] = useState('');
  const [songRequest, setSongRequest] = useState('');
  const [message, setMessage] = useState('');
  // Load saved progress
  useEffect(() => {
    const saved = localStorage.getItem('rsvpProgress');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.guest) {
          setGuest(parsed.guest);
          setIsAttending(parsed.isAttending);
          setPlusOnes(parsed.plusOnes || []);
          setGuestMeal(parsed.guestMeal || '');
          setGuestDietary(parsed.guestDietary || '');
          setSongRequest(parsed.songRequest || '');
          setMessage(parsed.message || '');
          setCurrentStep(parsed.currentStep || 0);
        }
      } catch (e) {
        console.error('Failed to load RSVP progress');
      }
    }
  }, []);
  // Save progress
  useEffect(() => {
    if (guest) {
      localStorage.setItem(
        'rsvpProgress',
        JSON.stringify({
          guest,
          isAttending,
          plusOnes,
          guestMeal,
          guestDietary,
          songRequest,
          message,
          currentStep
        })
      );
    }
  }, [
  guest,
  isAttending,
  plusOnes,
  guestMeal,
  guestDietary,
  songRequest,
  message,
  currentStep]
  );
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    setSearchError('');
    // Simulate API call
    setTimeout(() => {
      const foundGuest = mockGuests.find(
        (g) =>
        g.name.toLowerCase() === searchQuery.toLowerCase() ||
        g.code.toLowerCase() === searchQuery.toLowerCase()
      );
      if (foundGuest) {
        if (foundGuest.status !== 'pending') {
          setSearchError("This invitation has already been RSVP'd.");
        } else {
          setGuest(foundGuest);
          // Initialize plus ones array based on allowed count if they want to use them
          // We'll let them add them in step 3
          nextStep();
        }
      } else {
        setSearchError(
          "We couldn't find an invitation with that name or code. Please try again."
        );
      }
      setIsSearching(false);
    }, 1000);
  };
  const handleAttendanceSelection = (attending: boolean) => {
    setIsAttending(attending);
    if (!attending) {
      // Skip to extras if declining
      setCurrentStep(4);
    } else {
      // If attending but no plus ones allowed, skip to preferences
      if (guest?.allowedPlusOnes === 0) {
        setCurrentStep(3);
      } else {
        nextStep();
      }
    }
  };
  const handleAddPlusOne = () => {
    if (guest && plusOnes.length < guest.allowedPlusOnes) {
      setPlusOnes([
      ...plusOnes,
      {
        id: Date.now().toString(),
        name: '',
        mealChoice: ''
      }]
      );
    }
  };
  const handleRemovePlusOne = (index: number) => {
    const newPlusOnes = [...plusOnes];
    newPlusOnes.splice(index, 1);
    setPlusOnes(newPlusOnes);
  };
  const handleUpdatePlusOne = (
  index: number,
  field: keyof PlusOne,
  value: string) =>
  {
    const newPlusOnes = [...plusOnes];
    newPlusOnes[index] = {
      ...newPlusOnes[index],
      [field]: value
    };
    setPlusOnes(newPlusOnes);
  };
  const handleSubmit = () => {
    setIsSubmitting(true);
    // Simulate API submission
    setTimeout(() => {
      localStorage.removeItem('rsvpProgress');
      // In a real app, we'd update the backend here
      navigate('/rsvp/confirmation', {
        state: {
          guest,
          isAttending,
          plusOnes,
          guestMeal
        }
      });
    }, 2000);
  };
  const nextStep = () =>
  setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => {
    if (currentStep === 4 && !isAttending) {
      // If going back from extras and declined, go back to attendance
      setCurrentStep(1);
    } else if (currentStep === 3 && guest?.allowedPlusOnes === 0) {
      // If going back from preferences and no plus ones, go back to attendance
      setCurrentStep(1);
    } else {
      setCurrentStep((prev) => Math.max(prev - 1, 0));
    }
  };
  const mealOptions: MealChoice[] = [
  'Filet Mignon',
  'Herb-Crusted Salmon',
  'Wild Mushroom Risotto',
  'Kids Meal'];

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 50 : -50,
      opacity: 0
    })
  };
  // Render Step Content
  const renderStep = () => {
    switch (currentStep) {
      case 0:
        // Lookup
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-serif text-charcoal mb-3">
                Find Your Invitation
              </h2>
              <p className="text-muted">
                Please enter your full name or the unique code found on your
                RSVP card.
              </p>
            </div>
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="relative">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                  size={20} />
                
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="e.g. Jane Doe or JD2025"
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-champagne/30 focus:border-champagne focus:ring-2 focus:ring-champagne/20 outline-none transition-all bg-white/50 backdrop-blur-sm text-lg"
                  required />
                
              </div>
              {searchError &&
              <p className="text-error text-sm text-center bg-error/10 py-2 rounded-lg">
                  {searchError}
                </p>
              }
              <button
                type="submit"
                disabled={isSearching || !searchQuery.trim()}
                className="w-full py-4 bg-charcoal hover:bg-charcoal-light text-white rounded-xl font-medium transition-colors flex items-center justify-center disabled:opacity-70">
                
                {isSearching ?
                <Loader2 className="animate-spin" size={20} /> :

                'Continue'
                }
              </button>
            </form>
          </div>);

      case 1:
        // Attendance
        return (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <p className="font-accent italic text-champagne text-xl mb-2">
                Welcome,
              </p>
              <h2 className="text-3xl font-serif text-charcoal mb-3">
                {guest?.name}
              </h2>
              <p className="text-muted">
                Will you be joining us on October 18, 2025?
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => handleAttendanceSelection(true)}
                className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-4 ${isAttending === true ? 'border-success bg-success/5 shadow-md' : 'border-champagne/20 hover:border-champagne/50 bg-white'}`}>
                
                <CheckCircle2
                  size={40}
                  className={
                  isAttending === true ? 'text-success' : 'text-muted'
                  } />
                
                <span className="font-serif text-xl text-charcoal">
                  Joyfully Accept
                </span>
              </button>
              <button
                onClick={() => handleAttendanceSelection(false)}
                className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-4 ${isAttending === false ? 'border-error bg-error/5 shadow-md' : 'border-champagne/20 hover:border-champagne/50 bg-white'}`}>
                
                <XCircle
                  size={40}
                  className={
                  isAttending === false ? 'text-error' : 'text-muted'
                  } />
                
                <span className="font-serif text-xl text-charcoal">
                  Regretfully Decline
                </span>
              </button>
            </div>
          </div>);

      case 2:
        // Guests (+1s)
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-serif text-charcoal mb-3">
                Who is joining you?
              </h2>
              <p className="text-muted">
                Your invitation includes {guest?.allowedPlusOnes} additional
                guest{guest?.allowedPlusOnes !== 1 ? 's' : ''}.
              </p>
            </div>

            <div className="space-y-4">
              {plusOnes.map((plusOne, index) =>
              <div
                key={plusOne.id}
                className="p-5 bg-white rounded-xl border border-champagne/20 shadow-sm relative">
                
                  <button
                  onClick={() => handleRemovePlusOne(index)}
                  className="absolute top-4 right-4 text-muted hover:text-error transition-colors">
                  
                    <XCircle size={20} />
                  </button>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    Guest {index + 1} Name
                  </label>
                  <input
                  type="text"
                  value={plusOne.name}
                  onChange={(e) =>
                  handleUpdatePlusOne(index, 'name', e.target.value)
                  }
                  placeholder="Full Name"
                  className="w-full px-4 py-3 rounded-lg border border-champagne/30 focus:border-champagne focus:ring-1 focus:ring-champagne outline-none transition-all"
                  required />
                
                </div>
              )}

              {guest && plusOnes.length < guest.allowedPlusOnes &&
              <button
                onClick={handleAddPlusOne}
                className="w-full py-4 border-2 border-dashed border-champagne/40 text-champagne-dark rounded-xl font-medium hover:bg-champagne/5 transition-colors">
                
                  + Add Guest
                </button>
              }
            </div>
          </div>);

      case 3:
        // Preferences
        return (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-serif text-charcoal mb-3">
                Menu Preferences
              </h2>
              <p className="text-muted">
                Please select a meal for each attending guest.
              </p>
            </div>

            <div className="space-y-6">
              {/* Primary Guest Meal */}
              <div className="p-6 bg-white rounded-2xl border border-champagne/20 shadow-sm">
                <h3 className="font-serif text-xl text-charcoal mb-4 flex items-center gap-2">
                  <Utensils size={18} className="text-champagne" />{' '}
                  {guest?.name}
                </h3>
                <div className="space-y-3">
                  {mealOptions.map((meal) =>
                  <label
                    key={meal}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-cream-light cursor-pointer transition-colors border border-transparent hover:border-champagne/10">
                    
                      <input
                      type="radio"
                      name="guestMeal"
                      value={meal}
                      checked={guestMeal === meal}
                      onChange={(e) =>
                      setGuestMeal(e.target.value as MealChoice)
                      }
                      className="w-4 h-4 text-champagne focus:ring-champagne border-gray-300" />
                    
                      <span className="text-charcoal">{meal}</span>
                    </label>
                  )}
                </div>
              </div>

              {/* Plus Ones Meals */}
              {plusOnes.map((plusOne, index) =>
              <div
                key={plusOne.id}
                className="p-6 bg-white rounded-2xl border border-champagne/20 shadow-sm">
                
                  <h3 className="font-serif text-xl text-charcoal mb-4 flex items-center gap-2">
                    <Utensils size={18} className="text-champagne" />{' '}
                    {plusOne.name || `Guest ${index + 1}`}
                  </h3>
                  <div className="space-y-3">
                    {mealOptions.map((meal) =>
                  <label
                    key={meal}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-cream-light cursor-pointer transition-colors border border-transparent hover:border-champagne/10">
                    
                        <input
                      type="radio"
                      name={`plusOneMeal-${index}`}
                      value={meal}
                      checked={plusOne.mealChoice === meal}
                      onChange={(e) =>
                      handleUpdatePlusOne(
                        index,
                        'mealChoice',
                        e.target.value
                      )
                      }
                      className="w-4 h-4 text-champagne focus:ring-champagne border-gray-300" />
                    
                        <span className="text-charcoal">{meal}</span>
                      </label>
                  )}
                  </div>
                </div>
              )}

              {/* Dietary Restrictions */}
              <div className="p-6 bg-white rounded-2xl border border-champagne/20 shadow-sm">
                <label className="block font-serif text-xl text-charcoal mb-2">
                  Dietary Restrictions
                </label>
                <p className="text-sm text-muted mb-4">
                  Please list any allergies or dietary requirements for your
                  party.
                </p>
                <textarea
                  value={guestDietary}
                  onChange={(e) => setGuestDietary(e.target.value)}
                  placeholder="e.g. Peanut allergy, gluten-free, etc."
                  rows={3}
                  className="w-full px-4 py-3 rounded-lg border border-champagne/30 focus:border-champagne focus:ring-1 focus:ring-champagne outline-none transition-all resize-none" />
                
              </div>
            </div>
          </div>);

      case 4:
        // Extras
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-serif text-charcoal mb-3">
                Almost Done!
              </h2>
              <p className="text-muted">
                A few optional details before you submit.
              </p>
            </div>

            {isAttending &&
            <div className="p-6 bg-white rounded-2xl border border-champagne/20 shadow-sm">
                <label className="flex items-center gap-2 font-serif text-xl text-charcoal mb-2">
                  <Music size={20} className="text-champagne" /> Song Request
                </label>
                <p className="text-sm text-muted mb-4">
                  What song will get you on the dance floor?
                </p>
                <input
                type="text"
                value={songRequest}
                onChange={(e) => setSongRequest(e.target.value)}
                placeholder="Song title & artist"
                className="w-full px-4 py-3 rounded-lg border border-champagne/30 focus:border-champagne focus:ring-1 focus:ring-champagne outline-none transition-all" />
              
              </div>
            }

            <div className="p-6 bg-white rounded-2xl border border-champagne/20 shadow-sm">
              <label className="flex items-center gap-2 font-serif text-xl text-charcoal mb-2">
                <MessageSquare size={20} className="text-champagne" /> Message
                for the Couple
              </label>
              <p className="text-sm text-muted mb-4">
                Leave a note, advice, or well wishes!
              </p>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Your message..."
                rows={4}
                className="w-full px-4 py-3 rounded-lg border border-champagne/30 focus:border-champagne focus:ring-1 focus:ring-champagne outline-none transition-all resize-none" />
              
            </div>
          </div>);

      case 5:
        // Review
        return (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-serif text-charcoal mb-3">
                Review Your RSVP
              </h2>
              <p className="text-muted">
                Please confirm your details before submitting.
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-champagne/20 shadow-soft overflow-hidden">
              <div className="bg-champagne/10 p-6 border-b border-champagne/20 flex justify-between items-center">
                <div>
                  <h3 className="font-serif text-2xl text-charcoal">
                    {guest?.name}
                  </h3>
                  <p
                    className={`font-medium mt-1 ${isAttending ? 'text-success' : 'text-error'}`}>
                    
                    {isAttending ? 'Attending' : 'Not Attending'}
                  </p>
                </div>
                <button
                  onClick={() => setCurrentStep(1)}
                  className="text-sm text-champagne-dark underline">
                  
                  Edit
                </button>
              </div>

              {isAttending &&
              <div className="p-6 space-y-6">
                  {/* Meals Summary */}
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-serif text-lg text-charcoal">
                        Menu Selections
                      </h4>
                      <button
                      onClick={() => setCurrentStep(3)}
                      className="text-sm text-champagne-dark underline">
                      
                        Edit
                      </button>
                    </div>
                    <ul className="space-y-2 text-sm">
                      <li className="flex justify-between">
                        <span className="text-muted">{guest?.name}</span>
                        <span className="font-medium text-charcoal">
                          {guestMeal || 'None selected'}
                        </span>
                      </li>
                      {plusOnes.map((p, i) =>
                    <li key={i} className="flex justify-between">
                          <span className="text-muted">
                            {p.name || `Guest ${i + 1}`}
                          </span>
                          <span className="font-medium text-charcoal">
                            {p.mealChoice || 'None selected'}
                          </span>
                        </li>
                    )}
                    </ul>
                    {guestDietary &&
                  <div className="mt-3 p-3 bg-cream-light rounded-lg text-sm">
                        <span className="font-medium text-charcoal">
                          Dietary Notes:{' '}
                        </span>
                        <span className="text-muted">{guestDietary}</span>
                      </div>
                  }
                  </div>

                  <hr className="border-champagne/10" />

                  {/* Extras Summary */}
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-serif text-lg text-charcoal">
                        Extras
                      </h4>
                      <button
                      onClick={() => setCurrentStep(4)}
                      className="text-sm text-champagne-dark underline">
                      
                        Edit
                      </button>
                    </div>
                    <div className="space-y-3 text-sm">
                      {songRequest &&
                    <div>
                          <span className="font-medium text-charcoal block mb-1">
                            Song Request:
                          </span>
                          <span className="text-muted">{songRequest}</span>
                        </div>
                    }
                      {message &&
                    <div>
                          <span className="font-medium text-charcoal block mb-1">
                            Message:
                          </span>
                          <span className="text-muted italic">"{message}"</span>
                        </div>
                    }
                    </div>
                  </div>
                </div>
              }
            </div>
          </div>);

      default:
        return null;
    }
  };
  // Validation for Next button
  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return !!guest;
      case 1:
        return isAttending !== null;
      case 2:
        return plusOnes.every((p) => p.name.trim() !== '');
      case 3:
        if (!guestMeal) return false;
        if (plusOnes.some((p) => !p.mealChoice)) return false;
        return true;
      case 4:
        return true;
      // Extras are optional
      case 5:
        return true;
      default:
        return false;
    }
  };
  return (
    <div className="min-h-screen pt-24 pb-32 px-4 md:px-6 bg-cream-light flex flex-col">
      <div className="max-w-2xl mx-auto w-full flex-grow flex flex-col">
        {/* Header & Stepper */}
        <div className="mb-8">
          <h1 className="text-4xl font-serif text-center text-charcoal mb-2">
            RSVP
          </h1>
          <p className="text-center font-accent italic text-champagne text-xl mb-6">
            Sarah & James
          </p>
          {currentStep > 0 && currentStep < steps.length - 1 &&
          <ProgressStepper
            steps={steps.slice(1, -1)}
            currentStep={currentStep - 1} />

          }
        </div>

        {/* Main Content Area */}
        <div className="flex-grow relative">
          <AnimatePresence mode="wait" custom={1}>
            <motion.div
              key={currentStep}
              custom={1}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                type: 'tween',
                ease: 'easeInOut',
                duration: 0.3
              }}
              className="w-full">
              
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Sticky Bottom Navigation */}
      {currentStep > 0 &&
      <div className="fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-md border-t border-champagne/20 p-4 md:p-6 z-40">
          <div className="max-w-2xl mx-auto flex justify-between items-center gap-4">
            <button
            onClick={prevStep}
            className="px-6 py-3 text-charcoal font-medium hover:text-champagne transition-colors flex items-center gap-2">
            
              <ChevronLeft size={20} /> Back
            </button>

            {currentStep === steps.length - 1 ?
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="flex-1 md:flex-none px-8 py-3 bg-champagne hover:bg-champagne-dark text-white rounded-full font-medium transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-70">
            
                {isSubmitting ?
            <Loader2 className="animate-spin" size={20} /> :

            'Submit RSVP'
            }
              </button> :

          <button
            onClick={nextStep}
            disabled={!canProceed()}
            className="flex-1 md:flex-none px-8 py-3 bg-charcoal hover:bg-charcoal-light text-white rounded-full font-medium transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
            
                Next <ChevronRight size={20} />
              </button>
          }
          </div>
        </div>
      }
    </div>);

}