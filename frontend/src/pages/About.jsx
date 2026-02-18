import { assets } from "../assets/assets";
import NewsLetterBox from "../components/NewsLetterBox";
import Title from "../components/Title";

const About = () => {
  return (
    <div>
      <div className="text-center text-2xl border-t pt-8">
        <Title text1={"ABOUT"} text2={'US'} />
      </div>
      <div className="my-10 flex flex-col md:flex-row gap-16 ">
        <img src={assets.about_img} className="w-full md:max-w-112.5" alt="" />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Culpa
            veniam cupiditate odit in reiciendis voluptatum? Illo maiores alias
            praesentium necessitatibus.
          </p>

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus
            repudiandae quia, quas ratione voluptates obcaecati ipsa est aut et
            eveniet! Laboriosam possimus commodi veritatis quas.
          </p>
          <b className="text-gray-600">Our Mission</b>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae error rerum assumenda deserunt illum explicabo eius, expedita quo mollitia commodi.</p>
        </div>
      </div>
      <div className="text-2xl mb-5">
        <Title text1={'WHY'} text2={'CHOOSE US'} />
        
      </div>
        <div className="flex flex-col md:flex-row text-sm mb-20">
          <div className="border px-10 md:px-15 py-8 sm:py-20 flex flex-col gap-5">
            <b>Quality Assurance</b>
            <p className="text-gray-500">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, possimus beatae provident dolorem nulla repellendus quo nisi deserunt? Sequi, consequatur.</p>
            
          </div>
            <div className="border px-10 md:px-15 py-8 sm:py-20 flex flex-col gap-5">
            <b>Convenience</b>
            <p className="text-gray-500">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, possimus beatae provident dolorem nulla repellendus quo nisi deserunt? Sequi, consequatur.</p>
            
          </div>
            <div className="border px-10 md:px-15 py-8 sm:py-20 flex flex-col gap-5">
            <b>Exceptional Customer Service</b>
            <p className="text-gray-500">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, possimus beatae provident dolorem nulla repellendus quo nisi deserunt? Sequi, consequatur.</p>
            
          </div>

        </div>
        <NewsLetterBox />

    </div>
  );
};

export default About;
