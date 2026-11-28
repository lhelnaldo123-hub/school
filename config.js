/* THE ONLY FILE YOU CHANGE FOR EACH NEW SCHOOL.
   1. Firebase Console > Project settings > Your apps > Web app > copy the config values below.
   2. The "defaults" show until the school admin sets the real details inside the app (School page). */
window.SCHOOL_CONFIG={
 firebase:{
  apiKey:"AIzaSyA-HcB10hP7AL80XmPepPvSp6DzpwPjugw",
  authDomain:"school-eb3b5.firebaseapp.com",
  projectId:"school-eb3b5",
  storageBucket:"school-eb3b5.firebasestorage.app",
  messagingSenderId:"394280853759",
  appId:"1:394280853759:web:bcdfda42ef40186d3fecca"
 },
 defaults:{
  name:"Your School Name",
  short:"Your School",
  appTitle:"SBA System",
  motto:"Your school motto",
  tagline:"Building a Better Future Together",  /* small line under Loading on the start screen; the admin can change it */
  colour:"#0b2a8f",
  parentDomain:"@parent.school"  /* hidden ending added to a parent's phone number to make a login. For Tender Sprout use "@tscs-parent.com" so the existing parent accounts keep working. */
 }
};
