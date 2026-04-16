'use client';
// const error = () => {
//   return <div>there was an error...</div>;
// };

const error = ({error} : {error:Error}) => {
    console.log(error);
    
  return <div>there was an error...</div>;
};
export default error;