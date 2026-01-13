// outsource
import { Flex, Typography } from "antd";
import { FaFacebook } from "react-icons/fa";
// components
// hooks
// function
// constants
import { type SocialType } from "@contants";
// styled

const { Link } = Typography;

const Socials = ({ socials }: { socials: SocialType[] | undefined }) => {
    // -------------------------- VAR ---------------------------
    const mappingSocial = {
        facebook: <FaFacebook size={22} />,
    };
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    if (!socials || !socials?.length ) return null;
    return (
        <Flex gap={12} align='center'>
            {socials?.map((item, key) => {
                return (
                    <Link key={key} href={item?.url} target='_blank'>
                        {mappingSocial[item?.type]}
                    </Link>
                );
            })}
        </Flex>
    );
};
export default Socials;
