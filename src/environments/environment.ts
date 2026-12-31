export const environment = {
  production: false,
  academy: {
    name: 'Career Computer Academy',
    phonePrimary: '7999061439',
    phoneSecondary: '9172152822',
    address: 'Chhatrachhaya Colony, near Narayandas School, Pithampur, Dhar, Madhya Pradesh',
    trainingModes: ['Online', 'Classroom'] as const
  },
  // Set this to your deployed Cloudflare Worker URL after deployment.
  aiApiUrl: ''
};
