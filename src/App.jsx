// import { Route, Routes } from "react-router-dom";
// import Home from "./courses/Home";

// const App = () => {
//   return (
//     <Routes>
//       <Route path="/" element={<Home />} />
//     </Routes>
//   );
// };

// export default App;

import { Route, Routes } from "react-router-dom";
import Home from "./courses/Home";
import HTML from "./courses/html/HTML.JSX";
import CSS from "./courses/css/CSS";
import Javascript1 from "./courses/javascript/Javascript1";
import Javascript2 from "./courses/javascript/Javascript2";
import ReactRedux from "./courses/react-redux/ReactRedux";
import NodeExpressMongo from "./courses/node-express-mongo/NodeExpressMongo";
// import DevopsAws from "./courses/devops-aws/DevopsAws";
import ItGuide from "./courses/it-guide/ItGuide";
import DevopsAws from "./courses/devops-aws/DevopsAws";
// import HTML from "./courses/HTML";
// import CSS from "./courses/CSS";
// import JavaScriptPart1 from "./courses/JavaScriptPart1";
// import JavaScriptPart2 from "./courses/JavaScriptPart2";
// import ReactRedux from "./courses/ReactRedux";
// import NodeJSExpressMongoDB from "./courses/NodeJSExpressMongoDB";
// import DevOpsAWS from "./courses/DevOpsAWS";
// import ITGuide from "./courses/ITGuide";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/html" element={<HTML />} />
      <Route path="/css" element={<CSS />} />
      <Route path="/javascript-part-1" element={<Javascript1 />} />
      <Route path="/javascript-part-2" element={<Javascript2 />} />
      <Route path="/react-redux" element={<ReactRedux />} />
      <Route path="/nodejs-expressjs-mongodb" element={<NodeExpressMongo />} />
      <Route path="/devops-aws" element={<DevopsAws />} />
      <Route path="/it-guide" element={<ItGuide />} />
    </Routes>
  );
};

export default App;
