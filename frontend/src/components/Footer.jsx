import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div>
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr]  gap-14 my-10 mt-40 text-sm">
        <div>
          <img src={assets.logo} className="w-32 mb-5" alt="" />
          <p className="w-full sm:w-2/3 text-gray-600">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Consequatur facere temporibus consequuntur assumenda nesciunt distinctio eos perferendis ipsam, in aliquid.</p>
        </div>
        <div>
          <p className="text-xl font-medium mb-5">COMPNY</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>Home</li>
            <li>About As</li>
            <li>Delevery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div>
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>+1-282-456-8956</li>
            <li>dhruveshvastani@gmail.com</li>
          </ul>
        </div>
      </div>
      <div>
        <hr />
        <p className="py-5 text-sm text-center">CopyRight 2026@ forever.com All-Right Reserved</p>
      </div>
    </div>
  );
};

export default Footer;
