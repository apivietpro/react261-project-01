import { useParams } from "react-router-dom";
const Data = () => {
  //   const params = useParams();
  //   const id = params.id;
  const { id } = useParams();
  return <div>{id}</div>;
};

export default Data;
