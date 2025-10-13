import React, { useState, useEffect } from 'react';
import { Clock, Users, TrendingUp, Bell, ChevronRight, BarChart3, Activity, X, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Checkbox } from '@/components/ui/checkbox';

const AguraySystem = () => {
  const [view, setView] = useState('choice');
  const [mobileStep, setMobileStep] = useState('landing');
  const [formData, setFormData] = useState({ name: '', ageRange: '', service: 'General Consultation', symptoms: [], isPWD: false, isPregnant: false });
  const [queueNumber, setQueueNumber] = useState(null);
  const [currentServing, setCurrentServing] = useState(5);
  const [avgWaitTime, setAvgWaitTime] = useState(15);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  
  const [patients, setPatients] = useState([
    { id: 1, queueNum: '001', name: 'Maria Santos', age: '25', service: 'General Consultation', symptoms: ['Fever', 'Cough'], status: 'done' },
    { id: 2, queueNum: '002', name: 'Juan Dela Cruz', age: '23', service: 'General Consultation', symptoms: ['Rash', 'Itching'], status: 'done' },
    { id: 3, queueNum: '003', name: 'Ana Reyes', age: '20', service: 'General Consultation', symptoms: ['Stomach Pain'], status: 'done' },
    { id: 4, queueNum: '004', name: 'Pedro Garcia', age: '23', service: 'General Consultation', symptoms: ['Headache', 'Fever'], status: 'done' },
    { id: 5, queueNum: '005', name: 'Rosa Martinez', age: '25', service: 'General Consultation', symptoms: ['Cough', 'Sore Throat'], status: 'in progress' },
    { id: 6, queueNum: '006', name: 'Carlos Lopez', age: '21', service: 'General Consultation', symptoms: ['Fever', 'Vomiting'], status: 'waiting' },
    { id: 7, queueNum: '007', name: 'Linda Torres', age: '27', service: 'General Consultation', symptoms: ['Ear Pain'], status: 'waiting' },
    { id: 8, queueNum: '008', name: 'Miguel Ramos', age: '29', service: 'General Consultation', symptoms: ['Diarrhea', 'Stomach Pain'], status: 'waiting' },
  ]);

  const symptomsList = [
    'Fever',
    'Cough',
    'Sore Throat',
    'Headache',
    'Stomach Pain',
    'Vomiting',
    'Diarrhea',
    'Rash',
    'Ear Pain',
    'Runny Nose',
    'Difficulty Breathing',
    'Itching'
  ];

  const doctorName = "Dr. Sarah Gonzales";
  const secretaryName = "Ms. Jenny Cruz";

  // Check if patient's turn is near and show notification
  useEffect(() => {
    if (queueNumber && view === 'mobile') {
      const queuePos = parseInt(queueNumber);
      const difference = queuePos - currentServing;
      
      // Show notification when patient is 2 positions away
      if (difference === 2) {
        setNotificationMessage("Your turn is coming up soon! Please be ready.");
        setShowNotification(true);
      }
      // Show notification when it's their turn
      else if (difference === 0) {
        setNotificationMessage("It's your turn now! Please proceed to the counter.");
        setShowNotification(true);
      }
    }
  }, [currentServing, queueNumber, view]);

  const handleJoinQueue = () => {
    setMobileStep('form');
  };

  
  const handleSubmitForm = () => { //takes what patient typed in forms and saves into queue list/table in dashboard
    const newQueueNum = String(patients.length + 1).padStart(3, '0');
    setQueueNumber(newQueueNum);
    setPatients([...patients, {
      id: patients.length + 1,
      queueNum: newQueueNum,
      name: formData.name,
      age: formData.age,
      service: formData.service,
      symptoms: formData.symptoms,
      status: 'waiting'
    }]);
    setMobileStep('ticket');
  };

  const toggleSymptom = (symptom) => {
    setFormData(prev => ({
      ...prev,
      symptoms: prev.symptoms.includes(symptom)
        ? prev.symptoms.filter(s => s !== symptom)
        : [...prev.symptoms, symptom]
    }));
  };

  const handleCallNext = () => {
    setCurrentServing(prev => prev + 1);
    setPatients(patients.map(p => {
      if (p.queueNum === String(currentServing).padStart(3, '0')) {
        return { ...p, status: 'done' };
      }
      if (p.queueNum === String(currentServing + 1).padStart(3, '0')) {
        return { ...p, status: 'in progress' };
      }
      return p;
    }));
  };

  const addWaitTime = () => {
    setAvgWaitTime(prev => prev + 5);
  };

  const estimatedWait = queueNumber ? (parseInt(queueNumber) - currentServing) * avgWaitTime : 0;
  const totalWaiting = patients.filter(p => p.status === 'waiting').length;

  // Notification Component
  const PushNotification = () => {
    if (!showNotification) return null;

    return (
      <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-md px-4 animate-in slide-in-from-top">
        <Alert className="bg-green-600 text-white border-green-700 shadow-lg">
          <Bell className="h-5 w-5 text-white" />
          <AlertTitle className="text-white font-semibold ml-2">Queue Update</AlertTitle>
          <AlertDescription className="text-white ml-2">
            {notificationMessage}
          </AlertDescription>
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-2 right-2 text-white hover:bg-green-700"
            onClick={() => setShowNotification(false)}
          >
            <X className="h-4 w-4" />
          </Button>
        </Alert>
      </div>
    );
  };

  // Choice Screen
  if (view === 'choice') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <img 
              src="logo.png" 
              alt="Aguray Logo" 
              className="h-24 mx-auto mb-4"
            />
            <CardDescription>De Valley Medical Clinic</CardDescription>
            <p className="text-sm text-green-600 font-medium">General Consultation Department</p>
          </CardHeader>
          
          <CardContent className="space-y-3">
            <Button
              onClick={() => setView('mobile')}
              className="w-full bg-green-600 hover:bg-green-700 h-12"
            >
              Patient View (Mobile)
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
            
            <Button
              onClick={() => setView('desktop')}
              variant="secondary"
              className="w-full h-12"
            >
              General Consultation Dashboard
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>

            <Button
              onClick={() => setView('analytics')}
              className="w-full bg-emerald-600 hover:bg-emerald-700 h-12"
            >
              Clinic Analytics
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Mobile Patient View
  if (view === 'mobile') {
    return (
      <div className="min-h-screen bg-gray-50">
        <PushNotification />
        
        <div className="bg-green-600 text-white p-6 pb-8">
          <Button 
            onClick={() => setView('choice')}
            variant="link"
            className="text-white text-sm mb-4 p-0 h-auto"
          >
            ← Back to menu
          </Button>
          <div className="flex items-center gap-3">
            <img 
              src="logo.png" 
              alt="Aguray Logo" 
              className="h-12 bg-white rounded-lg p-1"
            />
            <div>
              <p className="text-green-100 text-sm">General Consultation Queue</p>
            </div>
          </div>
        </div>

        <div className="p-6 -mt-4">
          {mobileStep === 'landing' && (
            <div className="space-y-6">
              <Card>
                <CardContent className="p-8 text-center">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-10 h-10 text-green-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Skip the Wait
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Join the queue digitally and get notified when it's your turn
                  </p>
                  <Button
                    onClick={handleJoinQueue}
                    className="w-full bg-green-600 hover:bg-green-700"
                    size="lg"
                  >
                    Join Queue
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Currently Serving</p>
                      <p className="text-2xl font-bold text-gray-900">#{String(currentServing).padStart(3, '0')}</p>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-sm text-gray-600">Average Wait Time</p>
                    <p className="text-lg font-semibold text-gray-900">{avgWaitTime} minutes</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {mobileStep === 'form' && (
            <Card>
              <CardHeader>
                <CardTitle>Patient Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Enter your name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    type="tel"
                    value={formData.age}
                    onChange={(e) => setFormData({...formData, age: e.target.value})}
                    placeholder="Enter your age"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Service</Label>
                  <div className="p-4 rounded-lg border-2 border-green-600 bg-green-50">
                    <p className="font-medium text-green-700">General Consultation</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label>Symptoms (Select all that apply)</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {symptomsList.map((symptom) => (
                      <div key={symptom} className="flex items-center space-x-2">
                        <Checkbox
                          id={symptom}
                          checked={formData.symptoms.includes(symptom)}
                          onCheckedChange={() => toggleSymptom(symptom)}
                        />
                        <label
                          htmlFor={symptom}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                        >
                          {symptom}
                        </label>
                      </div>
                    ))}
                  </div>
                  {formData.symptoms.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {formData.symptoms.map(symptom => (
                        <Badge key={symptom} variant="secondary" className="bg-green-100 text-green-700">
                          {symptom}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-3 pt-4">
                  <Button
                    onClick={handleSubmitForm}
                    disabled={!formData.name || !formData.age || formData.symptoms.length === 0}
                    className="w-full bg-green-600 hover:bg-green-700"
                    size="lg"
                  >
                    Submit
                  </Button>

                  <Button
                    onClick={() => setMobileStep('landing')}
                    variant="outline"
                    className="w-full"
                    size="lg"
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {mobileStep === 'ticket' && (
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <Badge className="mb-4 bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                    <Bell className="w-4 h-4 mr-2" />
                    Queue Joined
                  </Badge>
                  
                  <h2 className="text-lg text-gray-600 mb-2">Your Queue Number</h2>
                  <div className="text-6xl font-bold text-green-600 mb-6">
                    {queueNumber}
                  </div>

                  <div className="space-y-3 text-left bg-gray-50 rounded-xl p-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Service</span>
                      <span className="font-semibold text-gray-900">{formData.service}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Currently Serving</span>
                      <span className="font-semibold text-gray-900">#{String(currentServing).padStart(3, '0')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Estimated Wait</span>
                      <span className="font-semibold text-gray-900">{estimatedWait} mins</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">People Ahead</span>
                      <span className="font-semibold text-gray-900">{parseInt(queueNumber) - currentServing}</span>
                    </div>
                    <div className="pt-3 border-t border-gray-200">
                      <span className="text-gray-600 text-sm">Symptoms:</span>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {formData.symptoms.map(symptom => (
                          <Badge key={symptom} variant="secondary" className="bg-green-100 text-green-700">
                            {symptom}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-amber-50 rounded-xl border border-amber-200">
                    <div className="flex items-start gap-3">
                      <Bell className="w-5 h-5 text-amber-600 mt-0.5" />
                      <div className="text-left">
                        <p className="text-sm font-medium text-amber-900 mb-1">
                          Notifications Enabled
                        </p>
                        <p className="text-xs text-amber-800">
                          You'll receive a push notification when your turn is near and when it's your turn
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Button
                onClick={() => {
                  setMobileStep('landing');
                  setFormData({ name: '', age: '', service: 'General Consultation', symptoms: [] });
                  setQueueNumber(null);
                  setShowNotification(false);
                }}
                variant="outline"
                className="w-full"
                size="lg"
              >
                Done
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Analytics View
  if (view === 'analytics') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src="logo.png" 
                alt="Aguray Logo" 
                className="h-10"
              />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Clinic Analytics</h1>
                <p className="text-sm text-gray-600">De Valley Medical Clinic</p>
              </div>
            </div>
            <Button 
              onClick={() => setView('choice')}
              variant="ghost"
            >
              ← Back to menu
            </Button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-green-600" />
                  </div>
                  <CardTitle>Peak Hours</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                  <span className="text-gray-700 font-medium">Morning</span>
                  <span className="text-green-700 font-bold">9:00 - 11:00 AM</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-700 font-medium">Afternoon</span>
                  <span className="text-gray-700 font-bold">2:00 - 4:00 PM</span>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600">Busiest Day</p>
                  <p className="text-xl font-bold text-gray-900">Monday</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <Activity className="w-6 h-6 text-emerald-600" />
                  </div>
                  <CardTitle>Most Requested</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center py-6">
                  <div className="text-5xl font-bold text-green-600 mb-2">
                    General Consultation
                  </div>
                  <p className="text-gray-600">Primary Service</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Card>
                    <CardContent className="p-3 text-center">
                      <p className="text-2xl font-bold text-gray-900">156</p>
                      <p className="text-xs text-gray-600">This Week</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-3 text-center">
                      <p className="text-2xl font-bold text-gray-900">628</p>
                      <p className="text-xs text-gray-600">This Month</p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-green-600" />
                  </div>
                  <CardTitle>Facility Capacity</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center py-4">
                  <div className="relative w-32 h-32 mx-auto mb-4">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="64" cy="64" r="56" stroke="#e5e7eb" strokeWidth="12" fill="none" />
                      <circle cx="64" cy="64" r="56" stroke="#16a34a" strokeWidth="12" fill="none" strokeDasharray="352" strokeDashoffset="88" strokeLinecap="round" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl font-bold text-gray-900">75%</span>
                      <span className="text-xs text-gray-600">Occupied</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Card className="bg-green-50">
                    <CardContent className="p-3 text-center">
                      <p className="text-2xl font-bold text-green-700">15</p>
                      <p className="text-xs text-gray-600">Occupied</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-3 text-center">
                      <p className="text-2xl font-bold text-gray-700">5</p>
                      <p className="text-xs text-gray-600">Available</p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-gray-600 mb-1">Today's Patients</p>
                <p className="text-3xl font-bold text-gray-900">42</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-gray-600 mb-1">Avg Wait Time</p>
                <p className="text-3xl font-bold text-gray-900">{avgWaitTime} min</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-gray-600 mb-1">Patient Satisfaction</p>
                <p className="text-3xl font-bold text-green-600">94%</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-gray-600 mb-1">No-Show Rate</p>
                <p className="text-3xl font-bold text-gray-900">3%</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // Desktop Dashboard
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <img 
                src="logo.png" 
                alt="Aguray Logo" 
                className="h-10"
              />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Aguray Dashboard – General Consultation</h1>
                <p className="text-sm text-gray-600">De Valley Medical Clinic Queue Management</p>
              </div>
            </div>
            <Button 
              onClick={() => setView('choice')}
              variant="ghost"
            >
              ← Back to menu
            </Button>
          </div>
          
          <div className="flex gap-6 pt-3 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Doctor:</span>
              <span className="text-sm font-semibold text-gray-900">{doctorName}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Secretary:</span>
              <span className="text-sm font-semibold text-gray-900">{secretaryName}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-3 gap-6 mb-6">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardDescription>Current Serving</CardDescription>
                <Clock className="w-5 h-5 text-green-600" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-gray-900 mb-4">#{String(currentServing).padStart(3, '0')}</p>
              <Button
                onClick={handleCallNext}
                className="w-full bg-green-600 hover:bg-green-700"
              >
                Call Next Patient
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardDescription>Avg Wait Time</CardDescription>
                <TrendingUp className="w-5 h-5 text-emerald-600" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-gray-900 mb-4">{avgWaitTime} mins</p>
              <Button
                onClick={addWaitTime}
                variant="outline"
                className="w-full"
              >
                Add Time: 5 mins
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardDescription>Total Patients Waiting</CardDescription>
                <Users className="w-5 h-5 text-green-600" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-5xl font-bold text-green-600">{totalWaiting}</p>
              <p className="text-sm text-gray-600 mt-2">In queue</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Patient Queue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Queue #</th>
                      <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Patient Name</th>
                      <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Age</th>
                      <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Service</th>
                      <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Symptoms</th>
                      <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {patients.map(patient => (
                      <tr key={patient.id} className="border-b transition-colors hover:bg-muted/50">
                        <td className="p-4 align-middle font-semibold">#{patient.queueNum}</td>
                        <td className="p-4 align-middle">{patient.name}</td>
                        <td className="p-4 align-middle">{patient.age}</td>
                        <td className="p-4 align-middle text-muted-foreground">{patient.service}</td>
                        <td className="p-4 align-middle">
                          <div className="flex flex-wrap gap-1 max-w-xs">
                            {patient.symptoms.map((symptom, idx) => (
                              <Badge 
                                key={idx} 
                                variant="outline" 
                                className="text-xs bg-blue-50 text-blue-700 border-blue-200"
                              >
                                {symptom}
                              </Badge>
                            ))}
                          </div>
                        </td>
                        <td className="p-4 align-middle">
                          <Badge 
                            variant={patient.status === 'done' ? 'default' : patient.status === 'in progress' ? 'secondary' : 'outline'}
                            className={
                              patient.status === 'done' 
                                ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-100'
                                : patient.status === 'in progress'
                                ? 'bg-green-100 text-green-700 hover:bg-green-100'
                                : ''
                            }
                          >
                            {patient.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AguraySystem;