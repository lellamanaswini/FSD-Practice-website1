import doctors from "../data/doctors";

function DoctorList() {

  return (

    <div>

      <h2>Available Doctors</h2>

      {doctors.map((doctor) => (

        <div className="card" key={doctor.id}>

          <h3>{doctor.name}</h3>

          <p>{doctor.specialization}</p>

        </div>

      ))}

    </div>

  );

}

export default DoctorList