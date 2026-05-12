export type Status = "created" | "pending" | "done";
export type Category = "Doctor" | "Hair Salon" | "Company" | "Dentist" | "Spa" | "Fitness" | "Legal" | "Banking";
export const categories: Category[] = ["Doctor","Hair Salon","Company","Dentist","Spa","Fitness","Legal","Banking"];
export const suggestions = ["Cardiologist","Dermatologist","Bridal Hair Styling","Startup Interview","HR Meeting","Dental Cleaning","Luxury Spa","Personal Trainer","Legal Consultation","Loan Appointment"];
const emojis: Record<Category,string>={Doctor:"🩺","Hair Salon":"💇","Company":"🏢",Dentist:"🦷",Spa:"🧖",Fitness:"🏋️",Legal:"⚖️",Banking:"🏦"};
export const providers = Array.from({length:72},(_,i)=>{
 const category=categories[i%categories.length];
 const names={Doctor:["Dr. Asha Sharma","Dr. Rohan Mehta","Dr. Priya Kulkarni"],"Hair Salon":["Glow Studio","Royal Cuts","Urban Looks"],Company:["NovaTech HR","Zenith Consulting","BluePeak Office"],Dentist:["Smile Care","Pearl Dental","Bright Dent"],Spa:["Aura Wellness","Lotus Spa","Calm Cove"],Fitness:["FitCore Gym","Pulse Fitness","Iron House"],Legal:["Justice Associates","LexPoint","Right Counsel"],Banking:["SecureBank","Finance Desk","Capital Hub"]}[category];
 return {id:`p${i+1}`,name:`${names[i%3]} ${Math.floor(i/8)+1}`,category,rating:Number((4.1+(i%9)/10).toFixed(1)),reviews:80+i*7,city:["Pune","Mumbai","Amravati","Nagpur","Delhi"][i%5],emoji:emojis[category],fee:[199,299,499,799,999][i%5]};
});
export const initialAppointments = Array.from({length:36},(_,i)=>({id:`A-${1000+i}`,token:`TOK-${2026}${i+31}`,category:categories[i%categories.length],provider:providers[i].name,date:`${(i%28)+1}`.padStart(2,"0")+" May 2026",time:["09:30 AM","10:15 AM","11:45 AM","02:00 PM","05:30 PM"][i%5],status:(['created','pending','done'] as Status[])[i%3]}));
