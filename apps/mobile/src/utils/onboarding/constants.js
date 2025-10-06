import {
  Calendar,
  Bell,
  CheckSquare,
  BookOpen,
  Target,
  GraduationCap,
  Briefcase,
  MapPin,
  TrendingUp,
  Mail,
} from "lucide-react-native";

export const tracks = [
  "Evidence",
  "Contracts",
  "Torts",
  "Criminal Law",
  "Property",
  "Constitutional Law",
];

export const notificationTimes = [
  "7:00 AM",
  "8:00 AM",
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
];

export const careerPaths = [
  {
    id: "biglaw",
    title: "Big Law / Corporate",
    description: "Large firm corporate practice",
  },
  {
    id: "midlaw",
    title: "Mid-Size Firm",
    description: "Regional or boutique practice",
  },
  {
    id: "solo",
    title: "Solo / Small Firm",
    description: "Independent or small practice",
  },
  {
    id: "public-interest",
    title: "Public Interest",
    description: "Legal aid, nonprofits, advocacy",
  },
  {
    id: "government",
    title: "Government",
    description: "DA, PD, city attorney, regulatory",
  },
  {
    id: "clerkship",
    title: "Judicial Clerkship",
    description: "Federal or state court clerk",
  },
  {
    id: "in-house",
    title: "In-House Counsel",
    description: "Corporate legal department",
  },
  {
    id: "unsure",
    title: "Still Exploring",
    description: "Haven't decided yet",
  },
];

export const studyGoals = [
  {
    id: "pass",
    title: "Just Pass",
    description: "Meet the minimum score to pass",
  },
  {
    id: "high-score",
    title: "High Score",
    description: "Score well above passing",
  },
  {
    id: "top-percentile",
    title: "Top 10%",
    description: "Achieve elite performance",
  },
];

export const jurisdictions = [
  "California",
  "New York",
  "Texas",
  "Florida",
  "Illinois",
  "Pennsylvania",
  "Ohio",
  "Georgia",
  "North Carolina",
  "New Jersey",
  "Virginia",
  "Washington",
  "Massachusetts",
  "Arizona",
  "Tennessee",
  "Indiana",
  "Maryland",
  "Wisconsin",
  "Colorado",
  "Minnesota",
  "Other",
];

export const steps = [
  {
    title: "Welcome to BarPrep Daily",
    subtitle: "Your daily companion for bar exam success",
    icon: BookOpen,
    content: "welcome",
  },
  {
    title: "Enter Your Email",
    subtitle: "For updates and important notifications",
    icon: Mail,
    content: "email",
  },
  {
    title: "Tell Us About Your Law School",
    subtitle: "Help us personalize your experience",
    icon: GraduationCap,
    content: "lawSchool",
  },
  {
    title: "What's Your Career Path?",
    subtitle: "We'll tailor content to your goals",
    icon: Briefcase,
    content: "careerPath",
  },
  {
    title: "Choose Your Jurisdiction",
    subtitle: "Where are you planning to practice?",
    icon: MapPin,
    content: "jurisdiction",
  },
  {
    title: "Set Your Study Goal",
    subtitle: "What score are you aiming for?",
    icon: Target,
    content: "studyGoal",
  },
  {
    title: "Select Your Study Tracks",
    subtitle: "Choose the MBE subjects to focus on",
    icon: CheckSquare,
    content: "tracks",
  },
  {
    title: "Set Your Exam Date",
    subtitle: "Help us track your countdown",
    icon: Calendar,
    content: "examDate",
  },
  {
    title: "Daily Notifications",
    subtitle: "Never miss your daily rule",
    icon: Bell,
    content: "notifications",
  },
  {
    title: "You're All Set!",
    subtitle: "Start your bar exam preparation journey",
    icon: TrendingUp,
    content: "complete",
  },
];
