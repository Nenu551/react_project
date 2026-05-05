import Cards from './components/Cards';

const App = () => {
  const jobsData = [
  {
    id: 1,
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCw9ADW_e3phAevjk1wGYCyOujxGmT_3cTQQ&s",
    companyName: "Amazon",
    postedDays: "2 days ago",
    jobRole: "Frontend Developer",
    roleType: "Full Time",
    level: "Junior",
    payPerHour: "$28/hr",
    location: "Mumbai, India"
  },
  {
    id: 2,
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeT4Y8Y-MUGCvXC6MmUQuJ-jdRrXfDntPQOw&s",
    companyName: "Meta",
    postedDays: "5 days ago",
    jobRole: "Full Stack Developer",
    roleType: "Part Time",
    level: "Senior",
    payPerHour: "$45/hr",
    location: "Bangalore, India"
  },
  {
    id: 3,
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzf-mFSVPG0NB4zca3DW3zh0EEgYKyyjrmNg&s",
    companyName: "Google",
    postedDays: "1 day ago",
    jobRole: "Backend Engineer",
    roleType: "Remote",
    level: "Mid",
    payPerHour: "$40/hr",
    location: "Hyderabad, India"
  },
  {
    id: 4,
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Netflix_icon.svg/500px-Netflix_icon.svg.png?_=20220806170125",
    companyName: "Netflix",
    postedDays: "7 days ago",
    jobRole: "UI/UX Designer",
    roleType: "Contract",
    level: "Senior",
    payPerHour: "$38/hr",
    location: "Pune, India"
  },
  {
    id: 5,
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv1Wf8gUut9820df2sdOPy_6I-AUkWx8QcBw&s",
    companyName: "Apple",
    postedDays: "3 days ago",
    jobRole: "iOS Developer",
    roleType: "Full Time",
    level: "Mid",
    payPerHour: "$50/hr",
    location: "Delhi, India"
  },
  {
    id: 6,
    logo: "https://s3-alpha.figma.com/hub/file/2747494711/31b6ad5c-b404-4086-a685-89b1d5294f1c-cover.png",
    companyName: "Microsoft",
    postedDays: "6 days ago",
    jobRole: "Cloud Engineer",
    roleType: "Hybrid",
    level: "Senior",
    payPerHour: "$55/hr",
    location: "Chennai, India"
  },
  {
    id: 7,
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwDiicpDsawpNveT7Ota2-EC_vZbP8vneTbg&s",
    companyName: "Spotify",
    postedDays: "4 days ago",
    jobRole: "React Developer",
    roleType: "Internship",
    level: "Junior",
    payPerHour: "$20/hr",
    location: "Ahmedabad, India"
  },
  {
    id: 8,
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsy9DVbzBn3nlR5glCzV6YT2O3UMU4FHFDRg&s",
    companyName: "Adobe",
    postedDays: "8 days ago",
    jobRole: "Data Analyst",
    roleType: "Full Time",
    level: "Mid",
    payPerHour: "$35/hr",
    location: "Kolkata, India"
  },
  {
    id: 9,
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Tesla_logo.png/1280px-Tesla_logo.png",
    companyName: "Tesla",
    postedDays: "10 days ago",
    jobRole: "DevOps Engineer",
    roleType: "Remote",
    level: "Senior",
    payPerHour: "$60/hr",
    location: "Jaipur, India"
  },
  {
    id: 10,
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSe3IU1RCsS4ozW3QOnKstCVJ8vKqhIR3PllQ&s",
    companyName: "Airbnb",
    postedDays: "9 days ago",
    jobRole: "Node.js Developer",
    roleType: "Part Time",
    level: "Junior",
    payPerHour: "$25/hr",
    location: "Surat, India"
  }
];


  return (
    <div className="cards-row">
      {
        jobsData.map((elem)=>{
            return <Cards 
            company = {elem.companyName}
            logo = {elem.logo}
            postedDays = {elem.postedDays}
            jobRole = {elem.jobRole}
            level = {elem.level}
            roleType = {elem.roleType}
            payPerHour = {elem.payPerHour}
            location = {elem.location}

            />
        })
      }
      
    </div>
  )
}

export default App
