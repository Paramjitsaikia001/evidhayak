
import WelcomeImage from "../assets/images/welcome_image.png"
const Main_bg = () => {
  return (
       <div className="absolute inset-0 z-0">
        <img src={WelcomeImage} alt="Background" className=" object-cover object-center" /> 
      </div>
  )
}

export default Main_bg