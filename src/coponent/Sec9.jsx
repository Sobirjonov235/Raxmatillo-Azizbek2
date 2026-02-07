import "./Sec9.css";
import { RiAppleFill } from "react-icons/ri";
import { FcGoogle } from "react-icons/fc";


const Sec9 = () => {
  return (
    <section className="how">
      <h2 className="how__title">How to get started</h2>

      <div className="how__steps">
        <div className="step">
          <div className="step__number">1</div>
          <h3 className="step__title">Download the app</h3>
          <p className="step__text">
            Changing lives on iOS, <br /> coming soon to Android
          </p>

          <div className="btns">
            <button className="btn1"><RiAppleFill />Sign up with iOS</button>
          <button className="btn2"><FcGoogle />Join Android waitlist</button>
          </div>
        </div>

        <div className="step">
          <div className="step__number">2</div>
          <h3 className="step__title">Connect your debts</h3>
          <p className="step__text">
            Through our Open Banking partner, Truelayer, you’ll be able
            to add all your credit cards to the app
          </p>
        </div>

        <div className="step">
          <div className="step__number">3</div>
          <h3 className="step__title">Track & pay</h3>
          <p className="step__text">
            Make repayments, overpayments and monitor your progress
            towards financial freedom
          </p>
        </div>
      </div>
    </section>
  );
};

export default Sec9;
