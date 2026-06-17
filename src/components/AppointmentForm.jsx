function AppointmentForm() {

  return (

    <div>

      <h2>Book Appointment</h2>

      <input type="text" placeholder="Enter Name" />

      <br /><br />

      <input type="email" placeholder="Enter Email" />

      <br /><br />

      <select>

        <option>Select Doctor</option>

        <option>Dr. Sharma</option>

        <option>Dr. Priya</option>

        <option>Dr. Raj</option>

      </select>

      <br /><br />

      <input type="date" />

      <br /><br />

      <button>Book Now</button>

    </div>

  );

}

export default AppointmentForm;