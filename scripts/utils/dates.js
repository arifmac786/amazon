// Create a tiny dayjs-like wrapper
export default function dayjs(date = new Date()) {
  return {
    date,

    // Add days (you can extend with months, years, etc.)
    add(amount, unit) {
      const newDate = new Date(this.date);
      if (unit === "days") {
        newDate.setDate(newDate.getDate() + amount);
      }
      return dayjs(newDate); // return wrapped
    },

    // Format date like "Monday, September 17"
    format(pattern) {
      const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
      ];

      return pattern
        .replace("dddd", days[this.date.getDay()])
        .replace("MMMM", months[this.date.getMonth()])
        .replace("D", this.date.getDate());
    }
  };
}

// ---- Usage ----
const today = dayjs();
const deliveryDate = today.add(7, "days");

// console.log(deliveryDate.format("dddd, MMMM D")); // Example: "Wednesday, September 24"
// console.log(dayjs); // shows your own library
