const Title = ({ text1, text2 }) => {
  return (
    <div className="inline-flex gap-2 items-center">
      <p className="text-gray-500 ">
        {text1} <span className="text-gray-700 font-medium">{text2}</span>
      </p>
      <p className="w-8 sm:w-11 h-[1.5px] bg-gray-800"></p>
    </div>
  );
};

export default Title;
