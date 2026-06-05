import RazorpayPayment from "../payment/RazorpayPayment";

function CourseDetails({ course }) {

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div>

      <h2>{course.title}</h2>
      <p>₹ {course.price}</p>

      <RazorpayPayment
        courseId={course.id}
        price={course.price}
        user={user}
      />

    </div>
  );
}

export default CourseDetails;
