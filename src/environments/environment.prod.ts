export const environment = {
  production: true,
  academy: {
    name: 'Career Computer Academy',
    phonePrimary: '7999061439',
    phoneSecondary: '9172152822',
    address: 'Chhatrachhaya Colony, near Narayandas School, Pithampur, Dhar, Madhya Pradesh',
    trainingModes: ['Online', 'Classroom'] as const
  },
  // Public endpoint only. Never put Gemini/API secrets in this file.
  aiApiUrl: 'https://shubham-computer-academy.vercel.app/api/chat'
};
