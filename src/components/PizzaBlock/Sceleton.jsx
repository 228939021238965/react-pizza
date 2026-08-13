import React from "react";
import ContentLoader from "react-content-loader";

const Sceleton = (props) => (
  <ContentLoader
    className="pizza-block"
    speed={2}
    width={280}
    height={465}
    viewBox="0 0 280 465"
    backgroundColor="#f3f3f3"
    foregroundColor="#ecebeb"
  >
    <circle cx="125" cy="125" r="125" />
    <rect x="19" y="251" rx="0" ry="0" width="211" height="19" />
    <rect x="124" y="278" rx="0" ry="0" width="6" height="0" />
    <rect x="86" y="271" rx="0" ry="0" width="3" height="0" />
    <rect x="43" y="272" rx="0" ry="0" width="40" height="0" />
    <rect x="54" y="277" rx="0" ry="0" width="46" height="0" />
    <rect x="88" y="283" rx="0" ry="0" width="6" height="0" />
    <rect x="88" y="283" rx="0" ry="0" width="11" height="0" />
    <rect x="21" y="286" rx="0" ry="0" width="209" height="72" />
    <rect x="21" y="375" rx="0" ry="0" width="88" height="32" />
    <rect x="122" y="375" rx="0" ry="0" width="106" height="38" />
  </ContentLoader>
);

export default Sceleton;
