import React from "react";
import { TextGenerateEffect } from "../../src/components/ui/text-generate-effect";
import { motion } from "motion/react";
import { Clock4, MapPin, UsersRound, Video, FileText } from "lucide-react";
import {
  HeroHighlight,
  Highlight,
} from "../../src/components/ui/hero-highlight";

const words = `Our comprehensive program combines theoretical knowledge with hands-on practice, mentorship, and real-world project experience.`;

export function TextGenerateEffectDemo() {
  return <TextGenerateEffect words={words} />;
}

const ProgramOverview = () => {
  return (
    <>
      <div className="pb-3 justify-center px-4 sm:px-6 md:px-8">
        <div className="text-center font-bold pb-6">
          <h1 className="text-2xl sm:text-3xl md:text-4xl mb-4 leading-tight">
            Why choose <span className="text-[#1E70C0]">AIAT </span>?
          </h1>
          <h2 className="text-base sm:text-lg max-w-4xl mx-auto text-gray-700 leading-relaxed">
            We are not just another online course provider. We are your complete career transformation partner.
          </h2>
          <div className="bg-white grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 justify-center items-start mt-6 sm:mt-10 mb-8 sm:mb-10 mx-2 sm:mx-6 md:mx-10 lg:mx-14 rounded-3xl shadow-glow p-4 sm:p-6 md:p-8 lg:p-10">
  <div className="flex flex-col items-center text-center px-2 sm:px-4">
    <img src="../overview_1.svg" alt="" className="mb-3" />
    <h2 className="font-bold text-base sm:text-lg mb-2 leading-snug">1:1 Mentorship</h2>
    <p className="text-xs sm:text-sm md:text-md text-gray-600 font-medium text-left leading-relaxed break-words">Personal Guidance From Industry Experts <br /> Who've Been In Your Shoes</p>
  </div>

  <div className="flex flex-col items-center text-center px-2 sm:px-4">
    <img src="../overview_2.svg" alt="" className="mb-3" />
    <h2 className="font-bold text-base sm:text-lg mb-2 leading-snug">Real-World Projects</h2>
    <p className=" text-xs sm:text-sm  md:text-md text-gray-600 font-medium text-left leading-relaxed break-words">Build Portfolio Projects That Employers <br />Actually Want To See</p>
  </div>

  <div className="flex flex-col items-center text-center px-2 sm:px-4">
    <img src="../overview_3.svg" alt="" className="mb-3" />
    <h2 className="font-bold text-base sm:text-lg mb-2 leading-snug">Career Launchpad</h2>
    <p className=" text-xs sm:text-sm md:text-md text-gray-600 font-medium text-left leading-relaxed break-words">Structured Pathway From Learning To <br /> Landing Your First Role</p>
  </div>

  <div className="flex flex-col items-center text-center px-2 sm:px-4">
    <img src="../overview_4.svg" alt="" className="mb-3" />
    <h2 className="font-bold text-base sm:text-lg mb-2 leading-snug">Lifetime Access & Community</h2>
    <p className="text-xs sm:text-sm  md:text-md text-gray-600 font-medium text-left leading-relaxed break-words">Keep Learning And Networking Long <br /> After Graduation</p>
  </div>

  <div className="flex flex-col items-center text-center px-2 sm:px-4">
    <img src="../overview_5.svg" alt="" className="mb-3" />
    <h2 className="font-bold text-base sm:text-lg mb-2 leading-snug">Feedback From Industry Experts</h2>
    <p className="text-xs sm:text-sm  md:text-md text-gray-600 font-medium text-left leading-relaxed break-words">Get Real-Time Feedback On Your Code, <br /> Projects, And Career Moves</p>
  </div>

  <div className="flex flex-col items-center text-center px-2 sm:px-4">
    <img src="../overview_6.svg" alt="" className="mb-3" />
    <h2 className="font-bold text-base sm:text-lg mb-2 leading-snug">Internship Support</h2>
    <p className="text-xs sm:text-sm md:text-md text-gray-600 font-medium text-left leading-relaxed break-words">Direct Connections To Internship <br /> Opportunities With Our Partners</p>
  </div>
</div>
</div>

        <div className="text-center font-bold pb-6 box shadow-2xl ">
          <div className=" rounded-3xl  p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold text-black mb-3">
              Our Track Record Speaks for Itself
            </h2>
            <p className="text-lg text-gray-600 mb-10">
              Join thousands of our other students who are now successfully pursuing their IT careers all over the world.
            </p>
            <div className="flex flex-wrap justify-center items-stretch gap-6">
              <div className="bg-[#FFFBEB] flex-1 min-w-[240px] rounded-2xl p-6">
                <div className="flex items-center justify-start gap-5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="50"
                    height="50"
                    viewBox="0 0 50 50"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_77_2)">
                      <path
                        d="M49.2188 24.2188H47.643C47.4908 19.807 46.053 15.5357 43.5063 11.9298C40.9597 8.324 37.4151 5.5407 33.3081 3.92194C29.2011 2.30319 24.7107 1.91951 20.3887 2.81805C16.0666 3.71659 12.1012 5.85821 8.97972 8.97974C8.83325 9.12624 8.75098 9.32492 8.75098 9.53208C8.75098 9.73924 8.83325 9.93792 8.97972 10.0844L11.1953 12.3C11.3418 12.4465 11.5405 12.5288 11.7477 12.5288C11.9548 12.5288 12.1535 12.4465 12.3 12.3C14.7645 9.83259 17.8939 8.13594 21.3064 7.41721C24.719 6.69848 28.2669 6.98875 31.5172 8.25259C34.7675 9.51643 37.5796 11.6992 39.6102 14.5344C41.6408 17.3696 42.8021 20.7347 42.9524 24.2188H41.4063C41.2573 24.2182 41.1112 24.2602 40.9853 24.3399C40.8594 24.4196 40.7589 24.5336 40.6956 24.6685C40.6324 24.8034 40.6091 24.9536 40.6284 25.1014C40.6477 25.2491 40.7089 25.3883 40.8047 25.5024L44.711 30.1899C44.7843 30.2778 44.876 30.3485 44.9797 30.3971C45.0834 30.4456 45.1965 30.4708 45.311 30.4708C45.4254 30.4708 45.5385 30.4456 45.6422 30.3971C45.7459 30.3485 45.8376 30.2778 45.911 30.1899L49.8172 25.5024C49.9129 25.3885 49.974 25.2496 49.9934 25.1022C50.0129 24.9547 49.9898 24.8047 49.927 24.6699C49.8641 24.5351 49.7641 24.421 49.6386 24.3411C49.5132 24.2612 49.3675 24.2188 49.2188 24.2188Z"
                        fill="#FDC600"
                      />
                      <path
                        d="M0.781233 25.7813H2.35701C2.50923 30.1931 3.94701 34.4644 6.49367 38.0702C9.04034 41.6761 12.5849 44.4594 16.6919 46.0781C20.7989 47.6969 25.2893 48.0806 29.6113 47.182C33.9334 46.2835 37.8988 44.1419 41.0203 41.0203C41.1668 40.8738 41.249 40.6752 41.249 40.468C41.249 40.2608 41.1668 40.0622 41.0203 39.9157L38.8047 37.7C38.6582 37.5536 38.4595 37.4713 38.2523 37.4713C38.0452 37.4713 37.8465 37.5536 37.7 37.7C35.2355 40.1675 32.1061 41.8641 28.6936 42.5829C25.281 43.3016 21.7331 43.0113 18.4828 41.7475C15.2325 40.4837 12.4204 38.3009 10.3898 35.4657C8.35917 32.6305 7.19788 29.2654 7.04764 25.7813H8.59373C8.74274 25.7819 8.88882 25.7399 9.01473 25.6602C9.14065 25.5805 9.24115 25.4665 9.30438 25.3316C9.36762 25.1967 9.39095 25.0465 9.37162 24.8987C9.35229 24.751 9.29111 24.6118 9.1953 24.4977L5.28904 19.8102C5.21572 19.7223 5.12398 19.6515 5.02029 19.603C4.91661 19.5545 4.80353 19.5293 4.68904 19.5293C4.57456 19.5293 4.46148 19.5545 4.3578 19.603C4.25411 19.6515 4.16237 19.7223 4.08905 19.8102L0.182795 24.4977C0.0871542 24.6116 0.0260204 24.7505 0.0065799 24.8979C-0.0128606 25.0454 0.0102003 25.1953 0.0730517 25.3302C0.135903 25.465 0.235933 25.579 0.361384 25.659C0.486834 25.7389 0.632491 25.7813 0.781233 25.7813Z"
                        fill="#FDC600"
                      />
                      <path
                        d="M20.9407 23.4375C21.3721 23.4375 21.7219 23.0877 21.7219 22.6562C21.7219 22.2248 21.3721 21.875 20.9407 21.875C20.5092 21.875 20.1594 22.2248 20.1594 22.6562C20.1594 23.0877 20.5092 23.4375 20.9407 23.4375Z"
                        fill="#FDC600"
                      />
                      <path
                        d="M25 16.4062C23.3003 16.4062 21.6388 16.9103 20.2256 17.8546C18.8123 18.7989 17.7109 20.141 17.0604 21.7113C16.41 23.2816 16.2398 25.0095 16.5714 26.6766C16.903 28.3436 17.7214 29.8748 18.9233 31.0767C20.1252 32.2786 21.6564 33.097 23.3234 33.4286C24.9905 33.7602 26.7184 33.59 28.2887 32.9396C29.859 32.2891 31.2012 31.1877 32.1454 29.7744C33.0897 28.3612 33.5938 26.6997 33.5938 25C33.5911 22.7216 32.6848 20.5373 31.0737 18.9263C29.4627 17.3152 27.2784 16.4089 25 16.4062ZM18.5938 22.6562C18.5938 22.1927 18.7312 21.7396 18.9887 21.3541C19.2463 20.9687 19.6123 20.6683 20.0406 20.4909C20.4689 20.3135 20.9401 20.2671 21.3947 20.3575C21.8494 20.448 22.267 20.6712 22.5948 20.999C22.9226 21.3267 23.1458 21.7444 23.2362 22.199C23.3267 22.6536 23.2802 23.1249 23.1028 23.5532C22.9255 23.9814 22.625 24.3475 22.2396 24.605C21.8542 24.8625 21.4011 25 20.9375 25C20.3159 25 19.7198 24.7531 19.2802 24.3135C18.8407 23.874 18.5938 23.2779 18.5938 22.6562ZM22.9391 30.1273C22.8881 30.2169 22.82 30.2955 22.7386 30.3586C22.6571 30.4218 22.564 30.4682 22.4646 30.4952C22.3652 30.5222 22.2614 30.5292 22.1592 30.5159C22.057 30.5027 21.9585 30.4693 21.8693 30.4178C21.7801 30.3663 21.7019 30.2976 21.6393 30.2158C21.5767 30.1339 21.5309 30.0405 21.5046 29.9409C21.4783 29.8413 21.4719 29.7375 21.4859 29.6354C21.4998 29.5333 21.5338 29.435 21.5859 29.3461L27.0547 19.8742C27.1056 19.7847 27.1738 19.706 27.2552 19.6429C27.3366 19.5798 27.4297 19.5334 27.5292 19.5064C27.6286 19.4794 27.7324 19.4723 27.8345 19.4856C27.9367 19.4989 28.0353 19.5323 28.1245 19.5838C28.2137 19.6353 28.2919 19.704 28.3544 19.7858C28.417 19.8676 28.4628 19.9611 28.4891 20.0607C28.5155 20.1603 28.5218 20.2641 28.5079 20.3662C28.4939 20.4683 28.4599 20.5666 28.4078 20.6555L22.9391 30.1273ZM29.0625 29.6875C28.599 29.6875 28.1458 29.55 27.7604 29.2925C27.375 29.035 27.0746 28.6689 26.8972 28.2407C26.7198 27.8124 26.6734 27.3412 26.7638 26.8865C26.8542 26.4319 27.0774 26.0142 27.4052 25.6865C27.733 25.3587 28.1506 25.1355 28.6053 25.045C29.0599 24.9546 29.5312 25.001 29.9594 25.1784C30.3877 25.3558 30.7537 25.6562 31.0113 26.0416C31.2688 26.4271 31.4063 26.8802 31.4063 27.3438C31.4063 27.9654 31.1593 28.5615 30.7198 29.001C30.2802 29.4406 29.6841 29.6875 29.0625 29.6875Z"
                        fill="#FDC600"
                      />
                      <path
                        d="M25 11.7188C22.3732 11.7188 19.8054 12.4977 17.6213 13.957C15.4372 15.4164 13.735 17.4907 12.7297 19.9175C11.7245 22.3443 11.4615 25.0147 11.974 27.591C12.4864 30.1674 13.7513 32.5338 15.6087 34.3913C17.4662 36.2487 19.8327 37.5136 22.409 38.0261C24.9853 38.5385 27.6557 38.2755 30.0825 37.2703C32.5094 36.265 34.5836 34.5628 36.043 32.3787C37.5023 30.1946 38.2813 27.6268 38.2813 25C38.2773 21.4788 36.8768 18.1029 34.3869 15.6131C31.8971 13.1232 28.5212 11.7227 25 11.7188ZM25 35.1562C22.9913 35.1562 21.0277 34.5606 19.3575 33.4446C17.6873 32.3286 16.3856 30.7424 15.6169 28.8866C14.8482 27.0308 14.647 24.9887 15.0389 23.0186C15.4308 21.0485 16.3981 19.2388 17.8185 17.8184C19.2388 16.3981 21.0485 15.4308 23.0186 15.0389C24.9887 14.647 27.0308 14.8481 28.8866 15.6168C30.7424 16.3856 32.3286 17.6873 33.4446 19.3575C34.5606 21.0277 35.1563 22.9913 35.1563 25C35.1532 27.6927 34.0821 30.2741 32.1781 32.1781C30.2741 34.0821 27.6927 35.1531 25 35.1562Z"
                        fill="#FDC600"
                      />
                      <path
                        d="M29.0593 28.125C29.4908 28.125 29.8406 27.7752 29.8406 27.3438C29.8406 26.9123 29.4908 26.5625 29.0593 26.5625C28.6279 26.5625 28.2781 26.9123 28.2781 27.3438C28.2781 27.7752 28.6279 28.125 29.0593 28.125Z"
                        fill="#FDC600"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_77_2">
                        <rect width="50" height="50" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                  <div className="text-left">
                    <p className="text-2xl font-bold text-black">90%</p>
                    <p className="text-base text-gray-700">Completion Rate</p>
                  </div>
                </div>
              </div>
              <div className="bg-[#E6FCF5] flex-1 min-w-[240px] rounded-2xl p-6">
                <div className="flex items-center justify-start gap-5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="47"
                    height="47"
                    viewBox="0 0 47 47"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_77_23)">
                      <path
                        d="M24.3336 37.0363C24.1017 37.1917 23.8343 37.2695 23.567 37.2695C23.2969 37.2695 23.0269 37.1902 22.7934 37.0316L0 21.5518V45.623C0 46.3835 0.616508 47 1.37695 47H45.623C46.3835 47 47 46.3835 47 45.623V21.8458L24.3336 37.0363Z"
                        fill="#00A4BD"
                      />
                      <path
                        d="M29.984 21.9252V17.6262L24.8768 18.7045V18.7744C24.8768 19.5349 24.2604 20.1514 23.4999 20.1514C22.7394 20.1514 22.1229 19.5349 22.1229 18.7744V18.6896L17.016 17.6233V21.9251C17.016 21.9806 17.0666 22.0313 17.1222 22.0313H29.8778C29.9334 22.0314 29.984 21.9807 29.984 21.9252Z"
                        fill="#00A4BD"
                      />
                      <path
                        d="M23.5 14.7496C24.1812 14.7496 24.7453 15.2447 24.8559 15.8942L30.6373 14.6736C30.6872 14.6631 30.9357 14.5999 30.9357 14.3872V12.1177C30.9357 11.967 30.8083 11.8397 30.6578 11.8397H16.3424C16.1918 11.8397 16.0646 11.967 16.0646 12.1177V14.3872C16.0646 14.6005 16.3105 14.6627 16.3599 14.6729L22.1462 15.8811C22.2621 15.238 22.8235 14.7496 23.5 14.7496Z"
                        fill="#00A4BD"
                      />
                      <path
                        d="M37.3906 24.9707V1.37695C37.3906 0.616508 36.7741 0 36.0136 0H10.9863C10.2259 0 9.60938 0.616508 9.60938 1.37695V24.7489L23.5721 34.2315L37.3906 24.9707ZM14.2621 21.9251V16.5793C13.6678 16.0226 13.3105 15.2441 13.3105 14.3872V12.1177C13.3105 10.4459 14.6706 9.08587 16.3423 9.08587H17.9443V6.83887C17.9443 5.04204 19.4061 3.58008 21.203 3.58008H25.7968C27.5938 3.58008 29.0556 5.04204 29.0556 6.83887V9.08587H30.6576C32.3293 9.08587 33.6893 10.4459 33.6893 12.1177V14.3872C33.6893 15.2426 33.3321 16.0208 32.7378 16.5778V21.9251C32.7378 23.5022 31.4547 24.7852 29.8778 24.7852H17.1222C15.5451 24.7852 14.2621 23.5021 14.2621 21.9251Z"
                        fill="#00A4BD"
                      />
                      <path
                        d="M26.3017 6.83887C26.3017 6.56522 26.0704 6.33398 25.7968 6.33398H21.203C20.9294 6.33398 20.6981 6.56522 20.6981 6.83887V9.08587H26.3016V6.83887H26.3017Z"
                        fill="#00A4BD"
                      />
                      <path
                        d="M40.1445 14.7238V23.1251L46.3078 18.9946L40.1445 14.7238Z"
                        fill="#00A4BD"
                      />
                      <path
                        d="M6.8555 14.7238L0.912109 18.8422L6.8555 22.8786V14.7238Z"
                        fill="#00A4BD"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_77_23">
                        <rect width="47" height="47" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                  <div className="text-left">
                    <p className="text-2xl font-bold text-black">87%</p>
                    <p className="text-base text-gray-700">Job Placement</p>
                  </div>
                </div>
              </div>
              <div className="bg-[#F3F0FF] flex-1 min-w-[240px] rounded-2xl p-6">
                <div className="flex items-center justify-start gap-5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="55"
                    height="55"
                    viewBox="0 0 55 55"
                    fill="none"
                  >
                    <path
                      d="M27.4954 26.6985C28.6449 25.1827 30.5545 24.3676 32.3177 23.7997C34.4609 23.1082 36.7094 22.7327 38.9442 22.4854C38.9167 22.4533 38.8847 22.4213 38.8572 22.3892C37.5337 20.9146 35.6515 20.1269 33.6778 20.1269C33.142 20.1269 32.6107 20.1269 32.0749 20.1269C31.8734 20.1269 31.649 20.0949 31.4521 20.1269C31.0995 20.1819 30.7194 20.4337 30.3714 20.5528C28.2556 21.2718 25.8834 21.1665 23.8455 20.246C23.4151 20.0536 22.9296 20.1269 22.458 20.1269C22.0366 20.1269 21.6199 20.1223 21.1986 20.1269C19.2294 20.1407 17.3381 20.9924 16.0466 22.4854C18.2814 22.7327 20.53 23.1082 22.6732 23.7997C24.4363 24.3676 26.346 25.1827 27.4954 26.6985Z"
                      fill="#7B20C8"
                    />
                    <path
                      d="M30.2705 19.6782C33.3984 18.5288 35.537 15.4651 35.537 12.1312C35.537 11.7053 35.5049 11.2748 35.4362 10.8535C34.9142 7.57913 32.3268 4.89553 29.0753 4.24982C25.778 3.59495 22.3434 5.11077 20.6078 7.99128C18.8675 10.881 19.1561 14.6636 21.3084 17.2602C23.4562 19.8568 27.1061 20.8414 30.2705 19.6782Z"
                      fill="#7B20C8"
                    />
                    <path
                      d="M22.1831 25.975C24.166 26.5383 26.0116 27.6236 27.4953 29.057C27.4953 29.0295 27.4907 29.0021 27.4907 28.9792C27.4129 27.7106 26.5474 26.7306 25.5353 26.0483C23.6439 24.7706 21.2763 24.2073 19.0644 23.7952C16.88 23.3922 14.6452 23.1403 12.4287 23.0853V26.465C13.569 26.1444 14.7276 25.9063 15.9046 25.7506C17.9882 25.4667 20.136 25.3888 22.1831 25.975Z"
                      fill="#7B20C8"
                    />
                    <path
                      d="M32.0291 24.7981C30.1241 25.4758 27.5824 26.7123 27.5 29.0524C28.3426 28.2373 29.3089 27.5366 30.3393 26.9825C32.1848 25.9887 34.2182 25.5033 36.311 25.5354C38.4221 25.5674 40.5333 25.8834 42.5666 26.4559C42.5666 25.3293 42.5666 24.2027 42.5666 23.0762C41.3347 23.1082 40.1028 23.2136 38.8755 23.3509C36.5629 23.6166 34.2273 24.015 32.0291 24.7981Z"
                      fill="#7B20C8"
                    />
                    <path
                      d="M26.1627 29.0112C26.1582 29.0112 26.1582 29.0112 26.1627 29.0112C24.8255 27.9304 23.2777 27.1153 21.6107 26.6985C19.9483 26.2864 18.2219 26.3413 16.532 26.5245C14.6498 26.7306 12.7814 27.1565 11.0045 27.8205C10.7939 27.8984 10.5878 27.9808 10.3817 28.0632C10.3085 28.0953 10.0108 28.1685 9.96041 28.251C9.93752 28.2922 9.965 28.4296 9.96957 28.4754C9.99247 28.9791 10.0199 29.4829 10.0428 29.9866C10.0749 30.614 10.1024 31.2414 10.1344 31.8688C10.1482 32.1894 10.1344 32.5282 10.1802 32.8488C10.226 33.1694 10.2764 33.4533 10.2764 33.7785C10.2764 33.8472 10.2535 33.9479 10.313 33.9891C10.4092 34.0532 10.7985 33.9983 10.9038 34.012C11.9525 34.1402 12.8867 34.818 13.3447 35.7751C13.6515 36.4163 13.6469 37.0803 13.6469 37.7718C13.6469 38.303 13.6881 38.8526 13.6286 39.3792C13.5141 40.4417 12.8455 41.3896 11.8838 41.8567C11.6411 41.9758 11.3846 42.0628 11.119 42.1132C11.0274 42.1315 10.6702 42.1269 10.629 42.1819C10.6015 42.2185 10.6382 42.3971 10.6428 42.4383C10.7435 44.5174 10.8443 46.5965 10.9404 48.6756C10.945 48.7352 10.945 48.7947 10.9496 48.8542C11.8747 48.149 13.1157 47.7826 14.2239 47.5124C15.6894 47.1598 17.2006 47.0087 18.7027 46.9904C20.1361 46.972 21.5558 47.1506 22.9067 47.6315C24.2989 48.1261 25.5766 48.9138 26.6482 49.935C26.6482 47.572 26.6482 45.2044 26.6482 42.8413C26.6482 39.1457 26.6482 35.4454 26.6482 31.7497C26.6482 31.1636 26.6482 30.5728 26.6482 29.9866C26.6482 29.8401 26.6665 29.6798 26.6482 29.5332C26.607 29.286 26.3642 29.1806 26.1627 29.0112Z"
                      fill="#7B20C8"
                    />
                    <path
                      d="M44.3709 42.1727C44.3388 42.1315 43.9175 42.1223 43.8305 42.104C43.6198 42.0582 43.4137 41.9895 43.2168 41.9025C42.0262 41.3759 41.3621 40.1989 41.3575 38.9213C41.3575 38.1931 41.2934 37.4329 41.385 36.7094C41.5774 35.2073 42.8642 34.0395 44.3754 33.9845C44.5174 33.98 44.6594 34.0258 44.7235 33.9158C44.783 33.8105 44.7189 33.5449 44.7235 33.4167C44.7326 33.1419 44.8151 32.8855 44.8288 32.6107C44.87 31.7681 44.9112 30.9208 44.9525 30.0782C44.9754 29.6432 44.9937 29.2127 45.0166 28.7776C45.0166 28.7364 45.0761 28.2647 45.0395 28.251C44.3113 27.8342 43.4137 27.5961 42.6123 27.3626C41.5545 27.0466 40.4691 26.8084 39.3792 26.6482C37.6252 26.3825 35.7843 26.2406 34.0257 26.5657C32.1298 26.9138 30.3484 27.793 28.8555 29.002C28.4341 29.3409 28.0312 29.7119 27.6648 30.1103C27.6053 30.1744 27.5228 30.2385 27.4999 30.3209C27.4587 30.4537 27.4999 30.6598 27.4999 30.7926V37.0391V45.7264V49.1198V50.2189C27.4999 50.3929 27.4496 50.654 27.4999 50.8234C27.5045 50.8463 27.4999 50.8784 27.4999 50.9013C28.9929 48.7947 31.6581 47.4987 34.1585 47.1232C35.8667 46.8667 37.6573 46.9766 39.3563 47.2377C40.5332 47.4208 41.7056 47.7048 42.8047 48.1765C43.2351 48.3642 43.6794 48.5703 44.0595 48.8588C44.119 47.6178 44.1785 46.3767 44.2381 45.1357C44.2747 44.3709 44.3113 43.6061 44.348 42.8459C44.3571 42.681 44.4258 42.4063 44.3754 42.2506C44.3617 42.2368 44.38 42.1865 44.3709 42.1727Z"
                      fill="#7B20C8"
                    />
                    <path
                      d="M12.7632 39.3564C12.864 38.6282 12.7861 37.8497 12.7861 37.117C12.7861 36.0591 12.0259 35.1157 10.9909 34.8913C10.6017 34.8089 10.162 34.9234 9.814 34.6898C9.53007 34.5021 9.42475 34.2044 9.42017 33.8793C9.41101 33.3435 9.4339 32.7848 8.81567 32.5787C8.28445 32.4001 7.70743 32.7756 7.64789 33.3343C7.62957 33.5221 7.64331 33.7144 7.64331 33.9022C7.64331 35.592 7.62957 37.2818 7.64331 38.9717C7.64789 39.7365 7.96846 40.4509 8.60043 40.8997C9.25988 41.3668 10.2628 41.44 11.0367 41.2569C11.9389 41.0462 12.635 40.2769 12.7632 39.3564Z"
                      fill="#7B20C8"
                    />
                    <path
                      d="M47.3476 37.9826C47.3476 36.4622 47.3476 34.9418 47.3476 33.4214C47.3476 32.3406 45.7676 32.2582 45.589 33.2657C45.5295 33.5908 45.6348 33.9343 45.5249 34.2502C45.3967 34.6074 45.0715 34.8135 44.7052 34.8364C44.2701 34.8685 43.8809 34.8731 43.4779 35.07C43.0794 35.2669 42.7406 35.5829 42.5162 35.9721C42.0857 36.7094 42.2093 37.6299 42.2093 38.4497C42.2093 39.3015 42.2643 40.0891 42.9375 40.7119C43.5557 41.289 44.3434 41.3531 45.1494 41.321C46.1294 41.2798 46.9949 40.6204 47.2651 39.6724C47.4162 39.1458 47.3476 38.5321 47.3476 37.9826Z"
                      fill="#7B20C8"
                    />
                  </svg>
                  <div className="text-left">
                    <p className="text-2xl font-bold text-black">2000+</p>
                    <p className="text-base text-gray-700">Student Trained</p>
                  </div>
                </div>
              </div>
              <div className="bg-[#F1F3F5] flex-1 min-w-[240px] rounded-2xl p-6">
                <div className="flex items-center justify-start gap-5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="50"
                    height="50"
                    viewBox="0 0 50 50"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_77_43)">
                      <path
                        d="M44.4313 9.2323C44.4313 12.5984 41.7026 15.327 38.3369 15.327C34.9708 15.327 32.2422 12.5984 32.2422 9.2323C32.2422 5.86659 34.9708 3.13794 38.3369 3.13794C41.7026 3.13794 44.4313 5.86659 44.4313 9.2323Z"
                        fill="#163A56"
                      />
                      <path
                        d="M27.7882 17.1268L24.8955 12.7892V5.38788C24.8955 2.43454 22.5136 0 19.5087 0H5.38788C2.3983 0 0 2.42004 0 5.38788V14.0167C0 16.9777 2.38953 19.4042 5.38788 19.4042H26.5694C27.7363 19.4042 28.4367 18.0996 27.7882 17.1268ZM12.4069 13.913H7.78198C6.9931 13.913 6.31447 13.306 6.27785 12.5179C6.23932 11.6764 6.90842 10.9833 7.74116 10.9833H12.4485C13.2797 10.9833 13.9503 11.6764 13.9114 12.5175C13.8752 13.306 13.1962 13.913 12.4069 13.913ZM17.1555 8.42095H7.78274C6.99425 8.42095 6.31599 7.81555 6.27823 7.0282C6.23779 6.18668 6.90765 5.49126 7.74116 5.49126H17.1139C17.9031 5.49126 18.5822 6.09818 18.6184 6.88667C18.6573 7.72781 17.9867 8.42095 17.1555 8.42095Z"
                        fill="#163A56"
                      />
                      <path
                        d="M11.3754 36.343C5.0663 36.3647 0 41.5733 0 47.8824V48.2036C0 49.1958 0.804138 50 1.79634 50H21.035C22.0272 50 22.8313 49.1958 22.8313 48.2036V47.7584C22.8313 41.4402 17.6987 36.3208 11.3754 36.343Z"
                        fill="#163A56"
                      />
                      <path
                        d="M18.6044 29.1546C18.6044 33.1246 15.3863 36.343 11.416 36.343C7.446 36.343 4.22754 33.1246 4.22754 29.1546C4.22754 25.1846 7.446 21.9662 11.416 21.9662C15.3863 21.9662 18.6044 25.1846 18.6044 29.1546Z"
                        fill="#163A56"
                      />
                      <path
                        d="M47.581 23.5351H29.0916C29.6367 18.9132 33.5673 15.327 38.3369 15.327C43.1052 15.327 47.0359 18.9132 47.581 23.5351Z"
                        fill="#163A56"
                      />
                      <path
                        d="M48.535 26.5625C49.3441 26.5625 49.9999 27.2182 49.9999 28.0273V45.3976C49.9999 46.2296 49.3056 46.9006 48.4637 46.8605C47.6767 46.8231 47.0702 46.1445 47.0702 45.3556V43.7237H25.1826C24.198 40.3721 22.0214 37.5244 19.1436 35.6777C20.6336 33.9149 21.5342 31.6376 21.5342 29.1542C21.5342 28.2589 21.4167 27.3907 21.197 26.5625H48.535Z"
                        fill="#163A56"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_77_43">
                        <rect width="50" height="50" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                  <div className="text-left">
                    <p className="text-2xl font-bold text-black">35+</p>
                    <p className="text-base text-gray-700">Industry Mentors</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="shadow-glow w-5/6 mx-auto rounded-3xl p-6 mt-12 mb-12">
            <h2 className="text-3xl font-bold text-center mt-8 pb-3 ">
AIAT Opens Doors to Careers in Leading MNCs and on the latest Technologies.            </h2>
            {/* <img
              src="companies.png"
              alt="Company Logos"
              className="mx-auto mt-4 w-4/6 p-5 "
            /> */}
           {/* <div className="flex justify-center items-center gap-4 sm:gap-6 md:gap-8 lg:gap-10 p-4 flex-wrap">
                <img 
                  src="google.png" 
                  alt="Google" 
                  className="w-16 h-10 sm:w-20 sm:h-12 md:w-24 md:h-14 lg:w-32 lg:h-20 object-contain" 
                />
                <img 
                  src="msft141.png" 
                  alt="Microsoft" 
                  className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 object-contain"
                />
                <img 
                  src="amazon.png" 
                  alt="Amazon" 
                  className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 object-contain"
                />
                <img 
                  src="meta143.png" 
                  alt="Meta" 
                  className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 object-contain"
                />
                <img 
                  src="apple144.png" 
                  alt="Apple" 
                  className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 object-contain"
                />
                <img 
                  src="netflix.png" 
                  alt="Netflix" 
                  className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 object-contain"
                />
             </div> */}
                <div className="w-full mt-12 mb-12">
                  <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-200px),transparent_100%)]">
                    <div className="flex items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none animate-infinite-scroll">
                      <ul className="flex items-center whitespace-nowrap">
                        <li>
                          <img src="../google.png" alt="Google" className="h-12" />
                        </li>
                        <li>
                          <img src="../msft141.png" alt="Microsoft" className="h-12" />
                        </li>
                        <li>
                          <img src="../amazon.png" alt="Amazon" className="h-12" />
                        </li>
                        <li>
                          <img src="../meta143.png" alt="Meta" className="h-12" />
                        </li>
                        <li>
                          <img src="../apple144.png" alt="Apple" className="h-12" />
                        </li>
                        <li>
                          <img src="../netflix.png" alt="Netflix" className="h-12" />
                        </li>
                        <li>
                          <img src="../google.png" alt="Google" className="h-12" />
                        </li>
                        <li>
                          <img src="../msft141.png" alt="Microsoft" className="h-12" />
                        </li>
                        <li>
                          <img src="../amazon.png" alt="Amazon" className="h-12" />
                        </li>
                        <li>
                          <img src="../meta143.png" alt="Meta" className="h-12" />
                        </li>
                        <li>
                          <img src="../apple144.png" alt="Apple" className="h-12" />
                        </li>
                        <li>
                          <img src="../netflix.png" alt="Netflix" className="h-12" />
                        </li>
                        <li>
                          <img src="../google.png" alt="Google" className="h-12" />
                        </li>
                        <li>
                          <img src="../msft141.png" alt="Microsoft" className="h-12" />
                        </li>
                        <li>
                          <img src="../amazon.png" alt="Amazon" className="h-12" />
                        </li>
                        <li>
                          <img src="../meta143.png" alt="Meta" className="h-12" />
                        </li>
                        <li>
                          <img src="../apple144.png" alt="Apple" className="h-12" />
                        </li>
                        <li>
                          <img src="../netflix.png" alt="Netflix" className="h-12" />
                        </li><li>
                          <img src="../google.png" alt="Google" className="h-12" />
                        </li>
                        <li>
                          <img src="../msft141.png" alt="Microsoft" className="h-12" />
                        </li>
                        <li>
                          <img src="../amazon.png" alt="Amazon" className="h-12" />
                        </li>
                        <li>
                          <img src="../meta143.png" alt="Meta" className="h-12" />
                        </li>
                        <li>
                          <img src="../apple144.png" alt="Apple" className="h-12" />
                        </li>
                        <li>
                          <img src="../netflix.png" alt="Netflix" className="h-12" />
                        </li><li>
                          <img src="../google.png" alt="Google" className="h-12" />
                        </li>
                        <li>
                          <img src="../msft141.png" alt="Microsoft" className="h-12" />
                        </li>
                        <li>
                          <img src="../amazon.png" alt="Amazon" className="h-12" />
                        </li>
                        <li>
                          <img src="../meta143.png" alt="Meta" className="h-12" />
                        </li>
                        <li>
                          <img src="../apple144.png" alt="Apple" className="h-12" />
                        </li>
                        <li>
                          <img src="../netflix.png" alt="Netflix" className="h-12" />
                        </li><li>
                          <img src="../google.png" alt="Google" className="h-12" />
                        </li>
                        <li>
                          <img src="../msft141.png" alt="Microsoft" className="h-12" />
                        </li>
                        <li>
                          <img src="../amazon.png" alt="Amazon" className="h-12" />
                        </li>
                        <li>
                          <img src="../meta143.png" alt="Meta" className="h-12" />
                        </li>
                        <li>
                          <img src="../apple144.png" alt="Apple" className="h-12" />
                        </li>
                        <li>
                          <img src="../netflix.png" alt="Netflix" className="h-12" />
                        </li><li>
                          <img src="../google.png" alt="Google" className="h-12" />
                        </li>
                        <li>
                          <img src="../msft141.png" alt="Microsoft" className="h-12" />
                        </li>
                        <li>
                          <img src="../amazon.png" alt="Amazon" className="h-12" />
                        </li>
                        <li>
                          <img src="../meta143.png" alt="Meta" className="h-12" />
                        </li>
                        <li>
                          <img src="../apple144.png" alt="Apple" className="h-12" />
                        </li>
                        <li>
                          <img src="../netflix.png" alt="Netflix" className="h-12" />
                        </li><li>
                          <img src="../google.png" alt="Google" className="h-12" />
                        </li>
                        <li>
                          <img src="../msft141.png" alt="Microsoft" className="h-12" />
                        </li>
                        <li>
                          <img src="../amazon.png" alt="Amazon" className="h-12" />
                        </li>
                        <li>
                          <img src="../meta143.png" alt="Meta" className="h-12" />
                        </li>
                        <li>
                          <img src="../apple144.png" alt="Apple" className="h-12" />
                        </li>
                        <li>
                          <img src="../netflix.png" alt="Netflix" className="h-12" />
                        </li><li>
                          <img src="../google.png" alt="Google" className="h-12" />
                        </li>
                        <li>
                          <img src="../msft141.png" alt="Microsoft" className="h-12" />
                        </li>
                        <li>
                          <img src="../amazon.png" alt="Amazon" className="h-12" />
                        </li>
                        <li>
                          <img src="../meta143.png" alt="Meta" className="h-12" />
                        </li>
                        <li>
                          <img src="../apple144.png" alt="Apple" className="h-12" />
                        </li>
                        <li>
                          <img src="../netflix.png" alt="Netflix" className="h-12" />
                        </li><li>
                          <img src="../google.png" alt="Google" className="h-12" />
                        </li>
                        <li>
                          <img src="../msft141.png" alt="Microsoft" className="h-12" />
                        </li>
                        <li>
                          <img src="../amazon.png" alt="Amazon" className="h-12" />
                        </li>
                        <li>
                          <img src="../meta143.png" alt="Meta" className="h-12" />
                        </li>
                        <li>
                          <img src="../apple144.png" alt="Apple" className="h-12" />
                        </li>
                        <li>
                          <img src="../netflix.png" alt="Netflix" className="h-12" />
                        </li><li>
                          <img src="../google.png" alt="Google" className="h-12" />
                        </li>
                        <li>
                          <img src="../msft141.png" alt="Microsoft" className="h-12" />
                        </li>
                        <li>
                          <img src="../amazon.png" alt="Amazon" className="h-12" />
                        </li>
                        <li>
                          <img src="../meta143.png" alt="Meta" className="h-12" />
                        </li>
                        <li>
                          <img src="../apple144.png" alt="Apple" className="h-12" />
                        </li>
                        <li>
                          <img src="../netflix.png" alt="Netflix" className="h-12" />
                        </li><li>
                          <img src="../google.png" alt="Google" className="h-12" />
                        </li>
                        <li>
                          <img src="../msft141.png" alt="Microsoft" className="h-12" />
                        </li>
                        <li>
                          <img src="../amazon.png" alt="Amazon" className="h-12" />
                        </li>
                        <li>
                          <img src="../meta143.png" alt="Meta" className="h-12" />
                        </li>
                        <li>
                          <img src="../apple144.png" alt="Apple" className="h-12" />
                        </li>
                        <li>
                          <img src="../netflix.png" alt="Netflix" className="h-12" />
                        </li><li>
                          <img src="../google.png" alt="Google" className="h-12" />
                        </li>
                        <li>
                          <img src="../msft141.png" alt="Microsoft" className="h-12" />
                        </li>
                        <li>
                          <img src="../amazon.png" alt="Amazon" className="h-12" />
                        </li>
                        <li>
                          <img src="../meta143.png" alt="Meta" className="h-12" />
                        </li>
                        <li>
                          <img src="../apple144.png" alt="Apple" className="h-12" />
                        </li>
                        <li>
                          <img src="../netflix.png" alt="Netflix" className="h-12" />
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>


          </div>
            
        
        </div>
         <span className="text-bold text-bold text-2xl sm:text-md md:text-2xl lg:text-3xl text-center flex justify-center mt-6 container">
              Our comprehensive programs combine theoretical knowledge with hands-on practice, mentorship, and real-world project experience to prepare you for a successful career in IT.
            </span>

        <div className="relative bg-[#022750] w-5/6 sm:w-4/6 mx-auto rounded-3xl mt-12 flex flex-wrap justify-center items-center gap-2 sm:gap-4 p-2 sm:p-4 -mb-4 z-10">
          <div className="flex flex-col items-center text-center text-white p-3 sm:p-6 transition-transform duration-200 ease-in-out hover:scale-105 flex-1 min-w-[150px] sm:min-w-[200px] max-w-[250px] pt-5">
            <Clock4
              className="w-8 h-8 sm:w-12 sm:h-12 mb-2 sm:mb-4"
            />
            <h3 className="text-sm sm:text-xl font-bold mb-1 sm:mb-2">8-12 weeks</h3>
            <p className="text-gray-300 text-xs sm:text-base">
              Flexible timeline to fit your schedule
            </p>
          </div>
          <div className="flex flex-col items-center text-center text-white p-3 sm:p-6 transition-transform duration-200 ease-in-out hover:scale-105 flex-1 min-w-[150px] sm:min-w-[200px] max-w-[250px]">
            <MapPin
              className="w-8 h-8 sm:w-12 sm:h-12 mb-2 sm:mb-4"
            />
            <h3 className="text-sm sm:text-xl font-bold mb-1 sm:mb-2">Online/Hybrid</h3>
            <p className="text-gray-300 text-xs sm:text-base">
              Learn from anywhere with optional in-person sessions
            </p>
          </div>
          <div className="flex flex-col items-center text-center text-white p-3 sm:p-6 transition-transform duration-200 ease-in-out hover:scale-105 flex-1 min-w-[150px] sm:min-w-[200px] max-w-[250px]">
            <UsersRound
              className="w-8 h-8 sm:w-12 sm:h-12 mb-2 sm:mb-4"
            />
            <h3 className="text-sm sm:text-xl font-bold mb-1 sm:mb-2">1:1 Mentorship</h3>
            <p className="text-gray-300 text-xs sm:text-base">
Personal Guidance From Industry Experts who have both vast technical and mentorship skills.            </p>
          </div>
        </div>

        <div className="bg-[#E6EFF6] w-5/6 mx-auto rounded-3xl flex flex-wrap flex-col-reverse sm:flex-row justify-center items-center gap-6 sm:gap-8 p-5 sm:p-8 md:p-12">
          <div className="flex-1 min-w-[200px] sm:min-w-[260px] md:min-w-[300px] lg:pr-8">
            <h2 className="text-2xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-zinc-800 mb-6 sm:mb-8 md:mb-10 text-center sm:text-left">
              Empower yourself with skills that define tomorrow.
            </h2>
            <div className="space-y-4 sm:space-y-5 md:space-y-6">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="bg-[#0058A3] rounded-full p-2 sm:p-3 flex-shrink-0">
                  <img
                    src="live.svg"
                    alt="Live Sessions Icon"
                    className="w-5 h-5 sm:w-6 sm:h-6"
                  />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-zinc-800">
                    Live Sessions
                  </h3>
                  <p className="text-zinc-600 mt-1 text-xs sm:text-sm md:text-base">
                    Interactive sessions led by seasoned industry professionals.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="bg-[#0058A3] rounded-full p-2 sm:p-3 flex-shrink-0">
                  <img
                    src="projs.svg"
                    alt="Real Projects Icon"
                    className="w-5 h-5 sm:w-6 sm:h-6"
                  />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-zinc-800">
                    Real Projects
                  </h3>
                  <p className="text-zinc-600 mt-1 text-xs sm:text-sm md:text-base">
                    Design and develop Projects which are similar to the latest- Employer and Industry needs.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="bg-[#0058A3] rounded-full p-2 sm:p-3 flex-shrink-0">
                  <img
                    src="live.svg"
                    alt="Career Support Icon"
                    className="w-5 h-5 sm:w-6 sm:h-6"
                  />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-zinc-800">
                    Career Support
                  </h3>
                  <p className="text-zinc-600 mt-1 text-xs sm:text-sm md:text-base">
                   Get Real-Time Feedback On programs you develop, Projects and Career Development strategies.
                  </p>
                </div>
              </div>
                <div className="flex items-start gap-3 sm:gap-4">
                <div className="bg-[#0058A3] rounded-full p-2 sm:p-3 flex-shrink-0">
                  <img
                  src="comms.svg"
                  alt="Community Icon"
                  className="w-5 h-5 sm:w-6 sm:h-6"
                  />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-zinc-800">Community</h3>
                  <p className="text-zinc-600 mt-1 text-xs sm:text-sm md:text-base">
                  Become part of a community that is always learning and networking even after completing the course. 
                  </p>
                </div>
                </div>
              </div>
              </div>

              <div className="flex-1 min-w-[180px] sm:min-w-[220px] md:min-w-[300px] mb-6 sm:mb-0 order-first sm:order-last">
              <img
                src="idiot.png"
                alt="Man with headphones studying on a laptop"
                className="rounded-2xl w-full h-auto object-cover"
              />
              </div>
      </div>
        </div>
    </>
  );
};

export default ProgramOverview;
