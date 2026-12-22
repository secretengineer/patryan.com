import { MobileNavigation, SiteImage } from "../components";
import "./styles.css";
import { useActiveBreakpoint } from "./breakpoint";
const imgImage = "/assets/087dc908d237a841fb179ce4083136aa260eaa43.png";
const imgImage1 = "/assets/6f09f30eea5f3dd309e1c9c655e139f665508154.png";
const imgImage2 = "/assets/5654ba029995f2b422b489b442723b7fd53ab667.png";
const imgImage3 = "/assets/e1d95da35b464234fa68fa729f4e69ee782e6a00.png";
const imgImage4 = "/assets/f20b578c46f2a47d1117ab7d2a5230580ec3f621.png";
const imgImage5 = "/assets/745f58e51110b03c36ff5c94366d9ca65a047127.png";
const imgImage6 = "/assets/9efd0e152edabc5207864b4bacfc31446612ff1a.png";
const imgImage7 = "/assets/2d498e69a2e880be070d94f04dcb62714fc92b1e.png";
const imgImage207 = "/assets/9f981b069d3a1f120ce8bf9e9b79cbd45544293a.png";
const imgImage8 = "/assets/5eade889896cdadda23329c0d89d4589e9d65702.png";
const imgImage9 = "/assets/fd37dc2818c176688c3aa150ad67ca973e96bfa3.png";

function AMobile() {
  return (
    <div className="h-[20px] relative shrink-0 w-[24.557px]" data-name="A" data-node-id="I1:411;1:809">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 24.5567 20" width="24.5567">
        <g clipPath="url(#clip0_0_258)" id="A">
          <path d="M0 20L7.21167 0H10.4792L17.6908 20H15.0425L13.0425 14.31H4.6475L2.6475 20H0ZM5.465 11.9433H12.2258L8.845 2.1125L5.465 11.9433Z" fill="#1D231C" id="Vector" />
          <path d="M21.3732 20V16.8167H24.5566V20H21.3732Z" fill="#1D231C" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_0_258">
            <rect fill="white" height="20" width="24.5567" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function LogoMobile() {
  return (
    <a href="/" aria-label="ADP company logo, goes to homepage" className="content-stretch flex flex-[1_0_0] gap-[24px] items-center max-w-[800px] min-w-px relative" data-name="Logo" data-node-id="I1:411;1:808">
      <AMobile />
    </a>
  );
}

function NavigationContainerMobile() {
  return <MobileNavigation nodeId="1:411"><LogoMobile /></MobileNavigation>;
}

function HeaderSectionMobile() {
  return (
    <div className="h-[61px] max-w-[1500px] relative shrink-0 w-full" data-name="Header section" data-node-id="1:295">
      <div className="flex flex-row items-center max-w-[inherit] size-full">
        <div className="content-stretch flex items-center max-w-[inherit] px-[10px] relative size-full">
          <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-none relative shrink-0 text-[14px] text-black tracking-[-0.01em] whitespace-nowrap" data-node-id="4:1440">
            ​
          </p>
        </div>
      </div>
    </div>
  );
}

function GalleryTitleMobile() {
  return (
    <div className="relative shrink-0 w-full" data-name="Gallery title" data-node-id="1:296">
      <div aria-hidden className="absolute border-[#273026] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pb-[20px] pt-[76px] px-[16px] relative size-full">
          <h1 className="[word-break:break-word] block font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[#273026] text-[14px] tracking-[-0.02em] whitespace-nowrap" data-node-id="1:297">
            GALLERY
          </h1>
        </div>
      </div>
    </div>
  );
}

function ProjectDetailsMobile() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start relative shrink-0 text-[#4e6d0b] text-[12px] w-full" data-name="Project details" data-node-id="1:304">
      <p className="relative shrink-0 w-full" data-node-id="1:305">
        Planting design, plant selection
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:306">
        2025
      </p>
    </div>
  );
}

function ContentMobile() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content" data-node-id="1:302">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[1.1] px-[10px] relative size-full tracking-[-0.02em]">
        <p className="font-['Geist:Regular',sans-serif] font-normal relative shrink-0 text-[#273026] text-[16px] w-full" data-node-id="1:303">
          Stone and foliage harmony
        </p>
        <ProjectDetailsMobile />
      </div>
    </div>
  );
}

function ImageBlock1Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start pb-[20px] relative shrink-0 w-full" data-name="Image block 1" data-node-id="1:300">
      <div className="h-[375px] relative shrink-0 w-full" data-name="Image" data-node-id="1:301">
        <SiteImage alt="Concrete staircase" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
      </div>
      <ContentMobile />
    </div>
  );
}

function ProjectDetailsMobile1() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start leading-[1.1] relative shrink-0 text-[#4e6d0b] text-[12px] w-full" data-name="Project details" data-node-id="1:312">
      <p className="relative shrink-0 w-full" data-node-id="1:313">
        Landscape
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:314">
        2025
      </p>
    </div>
  );
}

function ProjectInformationMobile() {
  return (
    <div className="relative shrink-0 w-full" data-name="Project information" data-node-id="1:310">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start px-[10px] relative size-full tracking-[-0.02em]">
        <p className="font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[#273026] text-[14px] whitespace-nowrap" data-node-id="1:311">
          Enduring conifer beauty
        </p>
        <ProjectDetailsMobile1 />
      </div>
    </div>
  );
}

function ImageBlock2Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start pb-[20px] relative shrink-0 w-full" data-name="Image block 2" data-node-id="1:308">
      <div className="aspect-[198/198] relative shrink-0 w-full" data-name="Image" data-node-id="1:309">
        <SiteImage alt="close-up of pine needles" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
      </div>
      <ProjectInformationMobile />
    </div>
  );
}

function ProjectDetailsMobile2() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start leading-[1.1] relative shrink-0 text-[#4e6d0b] text-[12px] w-full" data-name="Project details" data-node-id="1:319">
      <p className="relative shrink-0 w-full" data-node-id="1:320">
        Landscape
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:321">
        2025
      </p>
    </div>
  );
}

function ProjectInformationMobile1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Project information" data-node-id="1:317">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start pt-[8px] px-[10px] relative size-full tracking-[-0.02em]">
        <p className="font-['Geist:Regular',sans-serif] font-normal h-[18px] leading-[1.3] relative shrink-0 text-[#273026] text-[14px] w-[165px]" data-node-id="1:318">
          Classic hydrangea accents
        </p>
        <ProjectDetailsMobile2 />
      </div>
    </div>
  );
}

function ImageBlock2Mobile1() {
  return (
    <div className="content-stretch flex flex-col h-[437px] items-start relative shrink-0 w-full max-w-[375px]" data-name="Image block 2" data-node-id="1:315">
      <div className="aspect-[198/198] relative shrink-0 w-full" data-name="Image" data-node-id="1:316">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <SiteImage alt="backyard of modernist home" className="absolute h-[125.63%] left-0 max-w-none top-[-16.33%] w-[100.51%]" src={imgImage2} />
        </div>
      </div>
      <ProjectInformationMobile1 />
    </div>
  );
}

function ImageBlockPairMobile() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full max-w-[375px]" data-name="Image block pair" data-node-id="1:307">
      <ImageBlock2Mobile />
      <ImageBlock2Mobile1 />
    </div>
  );
}

function Row1Mobile() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[1500px] pb-[20px] pt-[8px] relative shrink-0 w-full" data-name="Row 1" data-node-id="1:299">
      <ImageBlock1Mobile />
      <ImageBlockPairMobile />
    </div>
  );
}

function ProjectDetailsMobile3() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start relative shrink-0 text-[#4e6d0b] text-[12px] w-full" data-name="Project details" data-node-id="1:327">
      <p className="relative shrink-0 w-full" data-node-id="1:328">
        Planting design
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:329">
        2025
      </p>
    </div>
  );
}

function ProjectInformationMobile2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Project information" data-node-id="1:325">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[1.1] px-[10px] relative size-full tracking-[-0.02em]">
        <p className="font-['Geist:Regular',sans-serif] font-normal relative shrink-0 text-[#273026] text-[16px] w-full" data-node-id="1:326">
          Lush, layered textures
        </p>
        <ProjectDetailsMobile3 />
      </div>
    </div>
  );
}

function ImageBlock1Mobile1() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start pb-[20px] relative shrink-0 w-full max-w-[375px]" data-name="Image block 1" data-node-id="1:323">
      <div className="relative shrink-0 size-[375px]" data-name="Image" data-node-id="1:324">
        <SiteImage alt="pool in green garden" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage3} />
      </div>
      <ProjectInformationMobile2 />
    </div>
  );
}

function ProjectDetailsMobile4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Project details" data-node-id="1:334">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start px-[10px] relative size-full tracking-[-0.02em]">
        <p className="font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[#273026] text-[14px] whitespace-nowrap" data-node-id="1:335">
          Ornamental plant detail
        </p>
        <p className="font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium leading-[1.1] min-w-full relative shrink-0 text-[#4e6d0b] text-[12px] w-[min-content]" data-node-id="1:336">
          Landscape
        </p>
        <p className="font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium leading-[1.1] min-w-full relative shrink-0 text-[#4e6d0b] text-[12px] w-[min-content]" data-node-id="1:337">
          2025
        </p>
      </div>
    </div>
  );
}

function ProjectInformationMobile3() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] h-[72px] items-start relative shrink-0 w-[200.78px]" data-name="Project information" data-node-id="1:332">
      <div className="relative shrink-0 size-[375px]" data-name="Image" data-node-id="1:333">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <SiteImage alt="close-up of flowers on vine" className="absolute h-[133.76%] left-[-3.51%] max-w-none top-[-13.58%] w-[107.01%]" src={imgImage4} />
        </div>
      </div>
      <ProjectDetailsMobile4 />
    </div>
  );
}

function ImageBlock2Mobile3() {
  return (
    <div className="content-stretch flex flex-col h-[457px] items-start relative shrink-0 w-full max-w-[375px]" data-name="Image block 2" data-node-id="1:331">
      <ProjectInformationMobile3 />
    </div>
  );
}

function ImageBlock2Mobile2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full max-w-[375px]" data-name="Image block 2" data-node-id="1:330">
      <ImageBlock2Mobile3 />
    </div>
  );
}

function Row2Mobile() {
  return (
    <div className="content-stretch flex flex-col items-start justify-end max-w-[1500px] relative shrink-0 w-full" data-name="Row 2" data-node-id="1:322">
      <ImageBlock1Mobile1 />
      <ImageBlock2Mobile2 />
    </div>
  );
}

function ProjectDetailsMobile5() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start relative shrink-0 text-[#4e6d0b] text-[12px] w-full" data-name="Project details" data-node-id="1:343">
      <p className="relative shrink-0 w-full" data-node-id="1:344">
        Water feature design and installation
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:345">
        2025
      </p>
    </div>
  );
}

function ProjectInformationMobile4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Project information" data-node-id="1:341">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[1.1] px-[10px] relative size-full tracking-[-0.02em]">
        <p className="font-['Geist:Regular',sans-serif] font-normal relative shrink-0 text-[#273026] text-[16px] w-full" data-node-id="1:342">
          Structured garden elegance
        </p>
        <ProjectDetailsMobile5 />
      </div>
    </div>
  );
}

function ImageBlock1Mobile2() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start pb-[20px] relative shrink-0 w-full max-w-[375px]" data-name="Image block 1" data-node-id="1:339">
      <div className="relative shrink-0 size-[375px]" data-name="Image" data-node-id="1:340">
        <SiteImage alt="pool in green garden" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage5} />
      </div>
      <ProjectInformationMobile4 />
    </div>
  );
}

function ProjectDetailsMobile6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Project details" data-node-id="1:350">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start px-[10px] relative size-full tracking-[-0.02em]">
        <p className="font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[#273026] text-[14px] whitespace-nowrap" data-node-id="1:351">
          Elegant rose blooms
        </p>
        <p className="font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium leading-[1.1] min-w-full relative shrink-0 text-[#4e6d0b] text-[12px] w-[min-content]" data-node-id="1:352">
          Landscape
        </p>
        <p className="font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium leading-[1.1] min-w-full relative shrink-0 text-[#4e6d0b] text-[12px] w-[min-content]" data-node-id="1:353">
          2025
        </p>
      </div>
    </div>
  );
}

function ProjectInformationMobile5() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] h-[72px] items-start relative shrink-0 w-[200.78px]" data-name="Project information" data-node-id="1:348">
      <div className="relative shrink-0 size-[375px]" data-name="Image" data-node-id="1:349">
        <SiteImage alt="close-up of flowers on vine" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage6} />
      </div>
      <ProjectDetailsMobile6 />
    </div>
  );
}

function ImageBlock2Mobile5() {
  return (
    <div className="content-stretch flex flex-col h-[457px] items-start relative shrink-0 w-full max-w-[375px]" data-name="Image block 2" data-node-id="1:347">
      <ProjectInformationMobile5 />
    </div>
  );
}

function ImageBlock2Mobile4() {
  return (
    <div className="content-stretch flex items-start pr-[74px] relative shrink-0 w-full max-w-[375px]" data-name="Image block 2" data-node-id="1:346">
      <ImageBlock2Mobile5 />
    </div>
  );
}

function Row3Mobile() {
  return (
    <div className="content-stretch flex flex-col items-start justify-end max-w-[1500px] relative shrink-0 w-full" data-name="Row 3" data-node-id="1:338">
      <ImageBlock1Mobile2 />
      <ImageBlock2Mobile4 />
    </div>
  );
}

function Frame1Mobile() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[375px]" data-node-id="1:356">
      <div className="relative shrink-0 size-[375px]" data-name="Image" data-node-id="1:357">
        <SiteImage alt="fountain in lush environment" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage7} />
      </div>
    </div>
  );
}

function ProjectDetailsMobile7() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start leading-none relative shrink-0 text-[#4e6d0b] text-[10px] tracking-[-0.01em] w-full" data-name="Project details" data-node-id="1:360">
      <p className="relative shrink-0 w-full" data-node-id="1:361">
        Landscape
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:362">
        2025
      </p>
    </div>
  );
}

function ProjectInformationMobile6() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] h-[46px] items-start pl-[10px] relative shrink-0 w-[180px]" data-name="Project information" data-node-id="1:358">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[#273026] text-[14px] tracking-[-0.02em] whitespace-nowrap" data-node-id="1:359">
        Ornamental plant detail
      </p>
      <ProjectDetailsMobile7 />
    </div>
  );
}

function ImageBlock1Mobile3() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start justify-center relative shrink-0 w-full max-w-[375px]" data-name="Image block 1" data-node-id="1:355">
      <Frame1Mobile />
      <ProjectInformationMobile6 />
    </div>
  );
}

function ProjectDetailsMobile8() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start leading-[1.1] relative shrink-0 text-[#4e6d0b] text-[12px] w-full" data-name="Project details" data-node-id="1:367">
      <p className="relative shrink-0 w-full" data-node-id="1:368">
        Architecture + Landscape
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:369">
        2025
      </p>
    </div>
  );
}

function ImageBlock2ContainMobile() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] h-[52px] items-start pl-[8px] pr-[10px] relative shrink-0 tracking-[-0.02em] w-[180px]" data-name="Image block 2 contain" data-node-id="1:365">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[#273026] text-[14px] whitespace-nowrap" data-node-id="1:366">
        Meticulous lawn detail
      </p>
      <ProjectDetailsMobile8 />
    </div>
  );
}

function ImageBlock2Mobile6() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start pb-[20px] relative shrink-0 w-full" data-name="Image block 2" data-node-id="1:363">
      <div className="h-[375px] relative shrink-0 w-full" data-name="image 207" data-node-id="1:364">
        <SiteImage alt="green garden with ponds and fountains" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage207} />
      </div>
      <ImageBlock2ContainMobile />
    </div>
  );
}

function Row4Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start max-w-[1500px] relative shrink-0 w-full" data-name="Row 4" data-node-id="1:354">
      <ImageBlock1Mobile3 />
      <ImageBlock2Mobile6 />
    </div>
  );
}

function ProjectDetailsMobile9() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start relative shrink-0 text-[#4e6d0b] text-[12px] w-full" data-name="Project details" data-node-id="1:375">
      <p className="relative shrink-0 w-full" data-node-id="1:376">
        Garden design, planting, floral installations
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:377">
        2025
      </p>
    </div>
  );
}

function ProjectInformationMobile7() {
  return (
    <div className="relative shrink-0 w-full" data-name="Project information" data-node-id="1:373">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[1.1] px-[10px] relative size-full tracking-[-0.02em]">
        <p className="font-['Geist:Regular',sans-serif] font-normal relative shrink-0 text-[#273026] text-[16px] whitespace-nowrap" data-node-id="1:374">
          Garden artistry in full bloom
        </p>
        <ProjectDetailsMobile9 />
      </div>
    </div>
  );
}

function ImageBlock1Mobile4() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="Image block 1" data-node-id="1:371">
      <div className="h-[375px] relative shrink-0 w-full" data-name="Image" data-node-id="1:372">
        <SiteImage alt="brick road with flowers on the side" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage8} />
      </div>
      <ProjectInformationMobile7 />
    </div>
  );
}

function ProjectDetailsMobile10() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start leading-none relative shrink-0 text-[#4e6d0b] text-[10px] tracking-[-0.01em] w-full" data-name="Project details" data-node-id="1:383">
      <p className="relative shrink-0 w-full" data-node-id="1:384">
        Landscape
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:385">
        2025
      </p>
    </div>
  );
}

function ProjectInformationMobile8() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] h-[46px] items-start pl-[8px] relative shrink-0 w-full max-w-[375px]" data-name="Project information" data-node-id="1:381">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[#273026] text-[14px] tracking-[-0.02em] whitespace-nowrap" data-node-id="1:382">
        Elegant rose blooms
      </p>
      <ProjectDetailsMobile10 />
    </div>
  );
}

function ImageBlock2Mobile8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] h-[457px] items-center justify-center min-w-px relative" data-name="Image block 2" data-node-id="1:379">
      <div className="relative shrink-0 size-[375px]" data-name="Image" data-node-id="1:380">
        <SiteImage alt="close-up of green plant" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage9} />
      </div>
      <ProjectInformationMobile8 />
    </div>
  );
}

function ImageBlock2Mobile7() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full max-w-[375px]" data-name="Image block 2" data-node-id="1:378">
      <ImageBlock2Mobile8 />
    </div>
  );
}

function Row5Mobile() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[1500px] pb-[100px] relative shrink-0 w-full" data-name="Row 5" data-node-id="1:370">
      <ImageBlock1Mobile4 />
      <ImageBlock2Mobile7 />
    </div>
  );
}

function MainMobile() {
  return (
    <main className="content-stretch flex flex-col items-start relative shrink-0 w-full" tabIndex={-1} data-name="Main" data-node-id="1:298">
      <Row1Mobile />
      <Row2Mobile />
      <Row3Mobile />
      <Row4Mobile />
      <Row5Mobile />
    </main>
  );
}

function FooterMainLinksMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start leading-[0] relative shrink-0 text-[0px] w-[297px]" data-name="Footer main links" data-node-id="1:390">
      <a className="block cursor-pointer relative shrink-0" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-node-id="1:391">
        <p className="leading-[1.3] text-[16px]">Company</p>
      </a>
      <a className="block cursor-pointer relative shrink-0" href="/services" target="_self" data-node-id="1:392">
        <p className="leading-[1.3] text-[16px]">Services</p>
      </a>
      <a className="block relative shrink-0" href="/gallery" target="_self" data-node-id="1:393">
        <p className="cursor-pointer leading-[1.3] text-[16px]">Gallery</p>
      </a>
    </div>
  );
}

function SecondRowMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0" data-name="Second row" data-node-id="1:396">
      <p className="leading-[1.3] relative shrink-0" data-node-id="1:397">
        hello@figma.com
      </p>
      <a className="block leading-[0] relative shrink-0" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-node-id="1:398">
        <p className="cursor-pointer leading-[1.3]">(646) 555-4561</p>
      </a>
    </div>
  );
}

function FooterContactInfoMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 text-[14px]" data-name="Footer contact info" data-node-id="1:394">
      <div className="leading-[0] relative shrink-0" data-node-id="1:395">
        <p className="leading-[1.3] mb-0">
          4827 Candyland Lane
          <br aria-hidden />
          Raleigh
        </p>
        <p className="leading-[1.3]">NC 27609</p>
      </div>
      <SecondRowMobile />
    </div>
  );
}

function FooterTopItemsMobile() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular',sans-serif] font-normal gap-[58px] items-start relative shrink-0 text-white tracking-[-0.02em] whitespace-nowrap" data-name="Footer top items" data-node-id="1:389">
      <FooterMainLinksMobile />
      <FooterContactInfoMobile />
    </div>
  );
}

function FooterHeadMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[150px] items-start relative shrink-0 w-full" data-name="Footer head" data-node-id="1:387">
      <a aria-label="ADP company logo, goes to homepage" className="aspect-[332.6019592285156/27.61600112915039] block cursor-pointer relative shrink-0 w-full" href="/" target="_self" data-name="Logo" data-node-id="1:388">
        <svg className="absolute block inset-0 size-full" fill="none" height="27.8151" preserveAspectRatio="none" viewBox="0 0 335 27.8151" width="335">
          <g id="Logo">
            <path d="M0 27.8151L10.0291 0H14.5736L24.6027 27.8151H20.9201L18.1386 19.9015H6.46407L3.68256 27.8151H0ZM7.60019 16.6107H17.0025L12.3013 2.93822L7.60019 16.6107Z" fill="white" />
            <path d="M27.1087 27.8151V23.3882H31.5356V27.8151H27.1087Z" fill="white" />
            <path d="M159.241 27.8151V0H167.86C172.143 0 175.434 1.21446 177.732 3.64339C180.057 6.0462 181.219 9.48064 181.219 13.9467C181.219 18.3867 180.083 21.8081 177.811 24.2109C175.539 26.6137 172.3 27.8151 168.095 27.8151H159.241ZM162.61 24.5243H167.86C171.125 24.5243 173.58 23.6494 175.225 21.8995C176.871 20.1235 177.693 17.4726 177.693 13.9467C177.693 10.3686 176.871 7.70465 175.225 5.95478C173.58 4.1788 171.125 3.2908 167.86 3.2908H162.61V24.5243Z" fill="white" />
            <path d="M181.6 27.8151V23.3882H186.026V27.8151H181.6Z" fill="white" />
            <path d="M313.647 27.8151V0H323.637C326.745 0 329.161 0.744348 330.885 2.23304C332.609 3.72174 333.471 5.78502 333.471 8.42288C333.471 10.1989 333.079 11.7398 332.295 13.0457C331.512 14.3254 330.389 15.3048 328.926 15.9839C327.464 16.6629 325.701 17.0025 323.637 17.0025H317.017V27.8151H313.647ZM317.017 13.7117H323.637C325.727 13.7117 327.294 13.2677 328.339 12.3797C329.409 11.4917 329.945 10.1728 329.945 8.42288C329.945 6.72525 329.409 5.44549 328.339 4.58362C327.294 3.72174 325.727 3.2908 323.637 3.2908H317.017V13.7117Z" fill="white" />
            <path d="M330.573 27.8151V23.3882H335V27.8151H330.573Z" fill="white" />
          </g>
        </svg>
      </a>
      <FooterTopItemsMobile />
    </div>
  );
}

function FacebookMobile() {
  return (
    <a aria-label="Facebook" className="block h-[15.66px] relative shrink-0 w-[8.761px]" href="https://www.facebook.com/figmadesign/" target="_blank" rel="noopener noreferrer" data-name="Facebook" data-node-id="1:401">
      <svg className="absolute block inset-0 size-full" fill="none" height="15.6641" preserveAspectRatio="none" viewBox="0 0 8.76099 15.6641" width="8.76099">
        <g id="Facebook">
          <path d="M8.06598 8.98779L8.60518 6.05157H5.46667V5.01311C5.46667 3.46144 6.07539 2.86467 7.65093 2.86467C8.14032 2.86467 8.53419 2.87658 8.76099 2.90045V0.238755C8.3313 0.119378 7.28092 0 6.6722 0C3.46143 0 1.98137 1.51589 1.98137 4.78634V6.05157H0V8.98779H1.98137V15.3772C2.7248 15.5616 3.50214 15.6602 4.30257 15.6602C4.69668 15.6602 5.08502 15.6359 5.46667 15.5898V8.98779H8.06598Z" fill="white" id="Vector" />
        </g>
      </svg>
    </a>
  );
}

function InstagramMobile() {
  return (
    <a aria-label="Instagram" className="block relative shrink-0 size-[14.982px]" href="https://www.instagram.com/figma/" target="_blank" rel="noopener noreferrer" data-name="Instagram" data-node-id="1:403">
      <svg className="absolute block inset-0 size-full" fill="none" height="14.9818" preserveAspectRatio="none" viewBox="0 0 14.9818 14.9818" width="14.9818">
        <g clipPath="url(#clip0_0_266)" id="Instagram">
          <path d="M7.4517 0.15625C9.45348 0.15625 9.70405 0.165462 10.4898 0.200468C11.2747 0.236395 11.8099 0.360758 12.2788 0.543158C12.7634 0.731084 13.1752 0.983495 13.5842 1.39343C13.9941 1.80245 14.2465 2.21331 14.4345 2.69879C14.6169 3.16768 14.7412 3.7029 14.7771 4.48777C14.8122 5.27356 14.8214 5.52413 14.8214 7.52592C14.8214 9.5277 14.8122 9.77827 14.7771 10.5641C14.7412 11.3489 14.6169 11.8842 14.4345 12.353C14.2493 12.8448 13.9592 13.2903 13.5842 13.6584C13.1742 14.0683 12.7643 14.3208 12.2788 14.5087C11.8099 14.6911 11.2747 14.8154 10.4898 14.8514C9.70405 14.8873 9.45348 14.8956 7.4517 14.8956C5.44991 14.8956 5.19934 14.8864 4.41355 14.8514C3.62868 14.8154 3.09346 14.6911 2.62457 14.5087C2.1328 14.3235 1.68732 14.0334 1.31921 13.6584C0.944214 13.2903 0.654041 12.8448 0.468939 12.353C0.28654 11.8842 0.162176 11.3489 0.126249 10.5641C0.0912432 9.77827 0.0820312 9.5277 0.0820312 7.52592C0.0820312 5.52413 0.0912432 5.27356 0.126249 4.48777C0.162176 3.7029 0.28654 3.16768 0.468939 2.69879C0.656865 2.21423 0.909276 1.80245 1.31921 1.39343C1.72823 0.983495 2.13909 0.731084 2.62457 0.543158C3.09346 0.360758 3.62868 0.236395 4.41355 0.200468C5.19934 0.165462 5.44991 0.15625 7.4517 0.15625ZM7.4517 1.48371C5.484 1.48371 5.25001 1.492 4.47343 1.52701C3.75489 1.56017 3.36522 1.67993 3.10544 1.78126C2.76091 1.91484 2.51586 2.07421 2.25793 2.33214C1.99999 2.59008 1.84062 2.83512 1.70704 3.17966C1.60571 3.43944 1.48595 3.82911 1.45279 4.54765C1.41778 5.32515 1.40949 5.55822 1.40949 7.52592C1.40949 9.49362 1.41778 9.7276 1.45279 10.5042C1.48595 11.2227 1.60571 11.6124 1.70704 11.8722C1.84062 12.2167 1.99999 12.4618 2.25793 12.7197C2.51586 12.9776 2.76091 13.137 3.10544 13.2706C3.36522 13.3719 3.75489 13.4917 4.47343 13.5248C5.25093 13.5598 5.484 13.5681 7.4517 13.5681C9.4194 13.5681 9.65339 13.5598 10.43 13.5248C11.1485 13.4917 11.5382 13.3719 11.798 13.2706C12.1425 13.137 12.3875 12.9776 12.6455 12.7197C12.9034 12.4618 13.0628 12.2167 13.1964 11.8722C13.2977 11.6124 13.4174 11.2227 13.4506 10.5042C13.4856 9.72668 13.4939 9.49362 13.4939 7.52592C13.4939 5.55822 13.4856 5.32423 13.4506 4.54765C13.4174 3.82911 13.2977 3.43944 13.1964 3.17966C13.0783 2.85955 12.8901 2.56995 12.6455 2.33214C12.4077 2.08749 12.1181 1.89925 11.798 1.78126C11.5382 1.67993 11.1485 1.56017 10.43 1.52701C9.65246 1.492 9.4194 1.48371 7.4517 1.48371ZM7.45354 9.91645C7.76777 9.91645 8.07893 9.85456 8.36924 9.73431C8.65955 9.61406 8.92334 9.4378 9.14553 9.21561C9.36773 8.99341 9.54398 8.72963 9.66424 8.43931C9.78449 8.149 9.84638 7.83785 9.84638 7.52361C9.84638 7.20938 9.78449 6.89823 9.66424 6.60791C9.54398 6.3176 9.36773 6.05382 9.14553 5.83162C8.92334 5.60943 8.65955 5.43317 8.36924 5.31292C8.07893 5.19267 7.76777 5.13077 7.45354 5.13077C6.81892 5.13077 6.21029 5.38288 5.76155 5.83162C5.3128 6.28037 5.0607 6.88899 5.0607 7.52361C5.0607 8.15823 5.3128 8.76686 5.76155 9.21561C6.21029 9.66435 6.81892 9.91645 7.45354 9.91645ZM7.45354 3.8374C7.93762 3.8374 8.41696 3.93275 8.86419 4.118C9.31143 4.30325 9.71779 4.57477 10.0601 4.91707C10.4024 5.25936 10.6739 5.66573 10.8592 6.11296C11.0444 6.56019 11.1398 7.03953 11.1398 7.52361C11.1398 8.0077 11.0444 8.48703 10.8592 8.93427C10.6739 9.3815 10.4024 9.78787 10.0601 10.1302C9.71779 10.4725 9.31143 10.744 8.86419 10.9292C8.41696 11.1145 7.93762 11.2098 7.45354 11.2098C6.4759 11.2098 5.53829 10.8215 4.84699 10.1302C4.15569 9.43886 3.76733 8.50126 3.76733 7.52361C3.76733 6.54597 4.15569 5.60837 4.84699 4.91707C5.53829 4.22577 6.4759 3.8374 7.45354 3.8374ZM12.0614 3.8374C12.0614 4.08172 11.9644 4.31603 11.7916 4.48879C11.6188 4.66155 11.3845 4.75861 11.1402 4.75861C10.8959 4.75861 10.6616 4.66155 10.4888 4.48879C10.3161 4.31603 10.219 4.08172 10.219 3.8374C10.219 3.59308 10.3161 3.35877 10.4888 3.18601C10.6616 3.01325 10.8959 2.91619 11.1402 2.91619C11.3845 2.91619 11.6188 3.01325 11.7916 3.18601C11.9644 3.35877 12.0614 3.59308 12.0614 3.8374Z" fill="white" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_0_266">
            <rect fill="white" height="14.9818" width="14.9818" />
          </clipPath>
        </defs>
      </svg>
    </a>
  );
}

function TikTokMobile() {
  return (
    <a aria-label="Watch us on TikTok" className="block overflow-clip relative shrink-0 size-[14.982px]" href="https://www.instagram.com/figma/" target="_blank" rel="noopener noreferrer" data-name="TikTok" data-node-id="1:405">
      <div className="absolute inset-[-2.16%_4.31%_1.79%_8.7%]" data-name="Vector" data-node-id="1:406">
        <svg className="absolute block inset-0 size-full" fill="none" height="15.0376" preserveAspectRatio="none" viewBox="0 0 13.0333 15.0376" width="13.0333">
          <path d="M11.4102 3.21601C11.3087 3.16356 11.2099 3.10605 11.1142 3.04372C10.8358 2.85966 10.5805 2.64278 10.3539 2.39776C9.78686 1.74898 9.57509 1.0908 9.49708 0.629983H9.50022C9.43506 0.247482 9.462 0 9.46607 0H6.88348V9.98637C6.88348 10.1205 6.88348 10.253 6.87785 10.3839C6.87785 10.4002 6.87628 10.4152 6.87534 10.4328C6.87534 10.44 6.87534 10.4475 6.87377 10.455C6.87377 10.4569 6.87377 10.4588 6.87377 10.4607C6.84655 10.819 6.73169 11.1651 6.5393 11.4686C6.34691 11.7721 6.08288 12.0237 5.77044 12.2012C5.44481 12.3864 5.07652 12.4836 4.70188 12.4831C3.49862 12.4831 2.52341 11.502 2.52341 10.2902C2.52341 9.07852 3.49862 8.09736 4.70188 8.09736C4.92966 8.09715 5.15602 8.133 5.37259 8.20356L5.37572 5.57399C4.71829 5.48906 4.05038 5.54131 3.41415 5.72744C2.77792 5.91356 2.18716 6.22952 1.67915 6.65539C1.23402 7.04215 0.859794 7.50363 0.573316 8.01905C0.464299 8.20701 0.0529774 8.9623 0.00316773 10.1881C-0.0281591 10.8839 0.180791 11.6047 0.28041 11.9026V11.9089C0.343064 12.0843 0.585847 12.683 0.981505 13.1877C1.30055 13.5925 1.67749 13.9481 2.10019 14.2431V14.2368L2.10645 14.2431C3.35671 15.0926 4.74292 15.0369 4.74292 15.0369C4.98288 15.0272 5.78673 15.0369 6.6996 14.6043C7.71208 14.1247 8.28849 13.4101 8.28849 13.4101C8.65674 12.9831 8.94955 12.4965 9.15437 11.9712C9.38807 11.3569 9.46607 10.6201 9.46607 10.3256V5.02765C9.4974 5.04644 9.91467 5.32243 9.91467 5.32243C9.91467 5.32243 10.5158 5.70775 11.4538 5.95868C12.1267 6.13724 13.0333 6.17484 13.0333 6.17484V3.61105C12.7156 3.64551 12.0706 3.54526 11.4102 3.21601Z" fill="white" id="Vector" />
        </svg>
      </div>
    </a>
  );
}

function YouTubeMobile() {
  return (
    <a aria-label="YouTube" className="block h-[11.587px] relative shrink-0 w-[17.721px]" href="https://www.youtube.com/figmadesign" target="_blank" rel="noopener noreferrer" data-name="YouTube" data-node-id="1:407">
      <svg className="absolute block inset-0 size-full" fill="none" height="11.587" preserveAspectRatio="none" viewBox="0 0 17.7213 11.587" width="17.7213">
        <g clipPath="url(#clip0_0_247)" id="YouTube">
          <path d="M17.0119 1.8873C16.8159 1.18867 16.2384 0.638671 15.5048 0.452181C14.1776 0.113281 8.84796 0.113281 8.84796 0.113281C8.84796 0.113281 3.51928 0.113281 2.19113 0.452181C1.45748 0.638671 0.880021 1.18867 0.684065 1.8873C0.328125 3.15202 0.328125 5.79317 0.328125 5.79317C0.328125 5.79317 0.328125 8.43432 0.684065 9.69904C0.880021 10.3977 1.45748 10.9477 2.19113 11.1342C3.51833 11.4731 8.84796 11.4731 8.84796 11.4731C8.84796 11.4731 14.1766 11.4731 15.5048 11.1342C16.2384 10.9477 16.8159 10.3977 17.0119 9.69904C17.3678 8.43432 17.3678 5.79317 17.3678 5.79317C17.3678 5.79317 17.3678 3.15202 17.0119 1.8873ZM6.95466 2.95323L12.6346 5.79317L6.95466 8.63312V2.95323Z" fill="white" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_0_247">
            <rect fill="white" height="11.587" width="17.7213" />
          </clipPath>
        </defs>
      </svg>
    </a>
  );
}

function SocialsMobile() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[11.977px] items-center relative shrink-0" data-name="Socials" data-node-id="1:400">
      <FacebookMobile />
      <InstagramMobile />
      <TikTokMobile />
      <YouTubeMobile />
    </div>
  );
}

function CopyrightMobile() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Copyright" data-node-id="1:409">
      <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-none relative shrink-0 text-[14px] text-white tracking-[-0.01em] whitespace-pre" data-node-id="1:410">{`© 2026  All Rights Reserved`}</p>
    </div>
  );
}

function FooterBottomMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start py-[40px] relative shrink-0 w-full" data-name="Footer bottom" data-node-id="1:399">
      <SocialsMobile />
      <CopyrightMobile />
    </div>
  );
}

function FooterSectionMobile() {
  return (
    <footer className="bg-[#1d231c] relative shrink-0 w-full" data-name="Footer section" data-node-id="1:386">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[150px] items-center pt-[20px] px-[20px] relative size-full">
          <FooterHeadMobile />
          <FooterBottomMobile />
        </div>
      </div>
    </footer>
  );
}

function MobileMobile() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-1_294" data-height="6009.47509765625" data-name="Mobile" data-node-id="1:294" data-width="375">
      <NavigationContainerMobile />
      <HeaderSectionMobile />
      <GalleryTitleMobile />
      <MainMobile />
      <FooterSectionMobile />
    </div>
  );
}

function ATablet() {
  return (
    <div className="h-[20px] relative shrink-0 w-[24.557px]" data-name="A" data-node-id="I1:293;1:867">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 24.5567 20" width="24.5567">
        <g clipPath="url(#clip0_0_258)" id="A">
          <path d="M0 20L7.21167 0H10.4792L17.6908 20H15.0425L13.0425 14.31H4.6475L2.6475 20H0ZM5.465 11.9433H12.2258L8.845 2.1125L5.465 11.9433Z" fill="#1D231C" id="Vector" />
          <path d="M21.3732 20V16.8167H24.5566V20H21.3732Z" fill="#1D231C" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_0_258">
            <rect fill="white" height="20" width="24.5567" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function LogoTablet() {
  return (
    <a aria-label="ADP company logo, goes to homepage" className="content-stretch cursor-pointer flex flex-[1_0_0] gap-[24px] items-center max-w-[800px] min-w-px relative" href="/" target="_self" data-name="Logo" data-node-id="I1:293;1:866">
      <ATablet />
    </a>
  );
}

function MobileNavBarTablet() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-name="Mobile nav bar" data-node-id="I1:293;1:865">
      <LogoTablet />
    </div>
  );
}

function Link1Tablet() {
  return (
    <div className="content-stretch flex items-center justify-end py-[8px] relative shrink-0 w-full" data-name="Link 1" data-node-id="I1:293;1:877">
      <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-[1.1] relative shrink-0 text-[24px] text-black text-right tracking-[-0.02em] whitespace-nowrap" data-node-id="I1:293;1:878">
        Gallery
      </p>
    </div>
  );
}

function Link2Tablet() {
  return (
    <a className="content-stretch cursor-pointer flex items-center justify-end py-[8px] relative shrink-0 w-full" href="/services" target="_self" data-name="Link 2" data-node-id="I1:293;1:879">
      <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-[1.1] relative shrink-0 text-[24px] text-black text-right tracking-[-0.02em] whitespace-nowrap" data-node-id="I1:293;1:880">
        Services
      </p>
    </a>
  );
}

function Link3Tablet() {
  return (
    <a className="content-stretch cursor-pointer flex items-center justify-end py-[8px] relative shrink-0 w-full" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-name="Link 3" data-node-id="I1:293;1:881">
      <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-[1.1] relative shrink-0 text-[24px] text-black text-right tracking-[-0.02em] whitespace-nowrap" data-node-id="I1:293;1:882">
        Get a Quote
      </p>
    </a>
  );
}

function MobileNavLinksTablet() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-[355px]" data-name="Mobile nav links" data-node-id="I1:293;1:876">
      <Link1Tablet />
      <Link2Tablet />
      <Link3Tablet />
    </div>
  );
}

function NavigationContainerTablet() {
  return (
    <header className="bg-white fixed left-0 right-0 top-0 z-[9999]" data-name="Navigation container" data-node-id="1:293">
      <div className="content-stretch flex gap-[10px] items-start p-[16px] relative size-full">
        <MobileNavBarTablet />
        <MobileNavLinksTablet />
      </div>
    </header>
  );
}

function HeaderSectionTablet() {
  return (
    <div className="h-[61px] max-w-[1500px] relative shrink-0 w-full" data-name="Header section" data-node-id="1:177">
      <div className="flex flex-row items-center max-w-[inherit] size-full">
        <div className="content-stretch flex items-center max-w-[inherit] px-[10px] relative size-full">
          <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-none relative shrink-0 text-[14px] text-black tracking-[-0.01em] whitespace-nowrap" data-node-id="4:1441">
            ​
          </p>
        </div>
      </div>
    </div>
  );
}

function GalleryTitleTablet() {
  return (
    <div className="relative shrink-0 w-full" data-name="Gallery title" data-node-id="1:178">
      <div aria-hidden className="absolute border-[#273026] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pb-[20px] pt-[76px] px-[16px] relative size-full">
          <h1 className="[word-break:break-word] block font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[#273026] text-[14px] tracking-[-0.02em] whitespace-nowrap" data-node-id="1:179">
            GALLERY
          </h1>
        </div>
      </div>
    </div>
  );
}

function ProjectDetailsTablet() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start relative shrink-0 text-[#4e6d0b] text-[12px] w-full" data-name="Project details" data-node-id="1:186">
      <p className="relative shrink-0 w-full" data-node-id="1:187">
        Planting design, plant selection
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:188">
        2025
      </p>
    </div>
  );
}

function ContentTablet() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[1.1] px-[10px] relative shrink-0 tracking-[-0.02em] w-[180px]" data-name="Content" data-node-id="1:184">
      <p className="font-['Geist:Regular',sans-serif] font-normal relative shrink-0 text-[#273026] text-[18px] whitespace-nowrap" data-node-id="1:185">
        Stone and foliage harmony
      </p>
      <ProjectDetailsTablet />
    </div>
  );
}

function ImageBlock1Tablet() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="Image block 1" data-node-id="1:182">
      <div className="aspect-[538.6767578125/403.0361633300781] relative shrink-0 w-full" data-name="Image" data-node-id="1:183">
        <SiteImage alt="Concrete staircase" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
      </div>
      <ContentTablet />
    </div>
  );
}

function ProjectDetailsTablet1() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start leading-[1.1] relative shrink-0 text-[#4e6d0b] text-[12px] w-full" data-name="Project details" data-node-id="1:194">
      <p className="relative shrink-0 w-full" data-node-id="1:195">
        Landscape
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:196">
        2025
      </p>
    </div>
  );
}

function ProjectInformationTablet() {
  return (
    <div className="h-[231px] relative shrink-0 w-full" data-name="Project information" data-node-id="1:192">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start px-[10px] relative size-full tracking-[-0.02em]">
        <p className="font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[#273026] text-[14px] whitespace-nowrap" data-node-id="1:193">
          Enduring conifer beauty
        </p>
        <ProjectDetailsTablet1 />
      </div>
    </div>
  );
}

function ImageBlock2Tablet() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0" data-name="Image block 2" data-node-id="1:190">
      <div className="h-[231px] relative shrink-0 w-[400px]" data-name="Image" data-node-id="1:191">
        <SiteImage alt="close-up of pine needles" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
      </div>
      <ProjectInformationTablet />
    </div>
  );
}

function ProjectDetailsTablet2() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start leading-[1.1] relative shrink-0 text-[#4e6d0b] text-[12px] w-full" data-name="Project details" data-node-id="1:201">
      <p className="relative shrink-0 w-full" data-node-id="1:202">
        Landscape
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:203">
        2025
      </p>
    </div>
  );
}

function ProjectInformationTablet1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Project information" data-node-id="1:199">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start pt-[8px] px-[10px] relative size-full tracking-[-0.02em]">
        <p className="font-['Geist:Regular',sans-serif] font-normal h-[18px] leading-[1.3] relative shrink-0 text-[#273026] text-[14px] w-[165px]" data-node-id="1:200">
          Classic hydrangea accents
        </p>
        <ProjectDetailsTablet2 />
      </div>
    </div>
  );
}

function ImageBlock2Tablet1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Image block 2" data-node-id="1:197">
      <div className="relative shrink-0 size-[400px]" data-name="Image" data-node-id="1:198">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <SiteImage alt="backyard of modernist home" className="absolute h-[125.63%] left-0 max-w-none top-[-16.33%] w-[100.51%]" src={imgImage2} />
        </div>
      </div>
      <ProjectInformationTablet1 />
    </div>
  );
}

function ImageBlockPairTablet() {
  return (
    <div className="content-stretch flex items-start pt-[100px] relative shrink-0 w-[800px]" data-name="Image block pair" data-node-id="1:189">
      <ImageBlock2Tablet />
      <ImageBlock2Tablet1 />
    </div>
  );
}

function Row1Tablet() {
  return (
    <div className="content-stretch flex flex-col items-end max-w-[1500px] pb-[100px] pt-[8px] relative shrink-0 w-full" data-name="Row 1" data-node-id="1:181">
      <ImageBlock1Tablet />
      <ImageBlockPairTablet />
    </div>
  );
}

function ProjectDetailsTablet3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Project details" data-node-id="1:209">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start px-[10px] relative size-full tracking-[-0.02em]">
        <p className="font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[#273026] text-[14px] whitespace-nowrap" data-node-id="1:210">
          Ornamental plant detail
        </p>
        <p className="font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium leading-[1.1] min-w-full relative shrink-0 text-[#4e6d0b] text-[12px] w-[min-content]" data-node-id="1:211">
          Landscape
        </p>
        <p className="font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium leading-[1.1] min-w-full relative shrink-0 text-[#4e6d0b] text-[12px] w-[min-content]" data-node-id="1:212">
          2025
        </p>
      </div>
    </div>
  );
}

function ProjectInformationTablet2() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] h-[246.018px] items-start relative shrink-0 w-[200.78px]" data-name="Project information" data-node-id="1:207">
      <div className="h-[246.018px] relative shrink-0 w-[400px]" data-name="Image" data-node-id="1:208">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <SiteImage alt="close-up of flowers on vine" className="absolute h-[133.76%] left-[-3.51%] max-w-none top-[-13.58%] w-[107.01%]" src={imgImage4} />
        </div>
      </div>
      <ProjectDetailsTablet3 />
    </div>
  );
}

function ImageBlock2Tablet3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px relative" data-name="Image block 2" data-node-id="1:206">
      <ProjectInformationTablet2 />
    </div>
  );
}

function ImageBlock2Tablet2() {
  return (
    <div className="content-stretch flex h-[246.018px] items-center justify-center relative shrink-0 w-[400px]" data-name="Image block 2" data-node-id="1:205">
      <ImageBlock2Tablet3 />
    </div>
  );
}

function ProjectDetailsTablet4() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start relative shrink-0 text-[#4e6d0b] text-[12px] w-full" data-name="Project details" data-node-id="1:217">
      <p className="relative shrink-0 w-full" data-node-id="1:218">
        Planting design
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:219">
        2025
      </p>
    </div>
  );
}

function ProjectInformationTablet3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[1.1] p-[10px] relative shrink-0 tracking-[-0.02em]" data-name="Project information" data-node-id="1:215">
      <p className="font-['Geist:Regular',sans-serif] font-normal relative shrink-0 text-[#273026] text-[18px] whitespace-nowrap" data-node-id="1:216">
        Lush, layered textures
      </p>
      <ProjectDetailsTablet4 />
    </div>
  );
}

function ImageBlock1Tablet1() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-[400px]" data-name="Image block 1" data-node-id="1:213">
      <div className="h-[403.036px] relative shrink-0 w-[400px]" data-name="Image" data-node-id="1:214">
        <SiteImage alt="pool in green garden" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage3} />
      </div>
      <ProjectInformationTablet3 />
    </div>
  );
}

function Row2Tablet() {
  return (
    <div className="content-stretch flex items-start max-w-[1500px] pb-[100px] relative shrink-0 w-full" data-name="Row 2" data-node-id="1:204">
      <ImageBlock2Tablet2 />
      <ImageBlock1Tablet1 />
    </div>
  );
}

function ProjectDetailsTablet5() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start relative shrink-0 text-[#4e6d0b] text-[12px] w-full" data-name="Project details" data-node-id="1:225">
      <p className="relative shrink-0 w-full" data-node-id="1:226">
        Water feature design and installation
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:227">
        2025
      </p>
    </div>
  );
}

function ProjectInformationTablet4() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[1.1] p-[10px] relative shrink-0 tracking-[-0.02em]" data-name="Project information" data-node-id="1:223">
      <p className="font-['Geist:Regular',sans-serif] font-normal relative shrink-0 text-[#273026] text-[18px] whitespace-nowrap" data-node-id="1:224">
        Structured garden elegance
      </p>
      <ProjectDetailsTablet5 />
    </div>
  );
}

function ImageBlock1Tablet2() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-[400px]" data-name="Image block 1" data-node-id="1:221">
      <div className="h-[403.036px] relative shrink-0 w-[400px]" data-name="Image" data-node-id="1:222">
        <SiteImage alt="pool in green garden" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage5} />
      </div>
      <ProjectInformationTablet4 />
    </div>
  );
}

function ProjectDetailsTablet6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Project details" data-node-id="1:232">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start px-[10px] relative size-full tracking-[-0.02em]">
        <p className="font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[#273026] text-[14px] whitespace-nowrap" data-node-id="1:233">
          Elegant rose blooms
        </p>
        <p className="font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium leading-[1.1] min-w-full relative shrink-0 text-[#4e6d0b] text-[12px] w-[min-content]" data-node-id="1:234">
          Landscape
        </p>
        <p className="font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium leading-[1.1] min-w-full relative shrink-0 text-[#4e6d0b] text-[12px] w-[min-content]" data-node-id="1:235">
          2025
        </p>
      </div>
    </div>
  );
}

function ProjectInformationTablet5() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] h-[246.018px] items-start relative shrink-0 w-[200.78px]" data-name="Project information" data-node-id="1:230">
      <div className="h-[246.018px] relative shrink-0 w-[400px]" data-name="Image" data-node-id="1:231">
        <SiteImage alt="close-up of flowers on vine" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage6} />
      </div>
      <ProjectDetailsTablet6 />
    </div>
  );
}

function ImageBlock2Tablet5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px relative" data-name="Image block 2" data-node-id="1:229">
      <ProjectInformationTablet5 />
    </div>
  );
}

function ImageBlock2Tablet4() {
  return (
    <div className="content-stretch flex h-[246.018px] items-center justify-center pr-[74px] relative shrink-0 w-[400px]" data-name="Image block 2" data-node-id="1:228">
      <ImageBlock2Tablet5 />
    </div>
  );
}

function Row3Tablet() {
  return (
    <div className="content-stretch flex items-start max-w-[1500px] pb-[100px] relative shrink-0 w-full" data-name="Row 3" data-node-id="1:220">
      <ImageBlock1Tablet2 />
      <ImageBlock2Tablet4 />
    </div>
  );
}

function Frame1Tablet() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 size-[400px]" data-node-id="1:238">
      <div className="aspect-[198/198] relative shrink-0 w-full" data-name="Image" data-node-id="1:239">
        <SiteImage alt="fountain in lush environment" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage7} />
      </div>
    </div>
  );
}

function ProjectDetailsTablet7() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start leading-none relative shrink-0 text-[#4e6d0b] text-[10px] tracking-[-0.01em] w-full" data-name="Project details" data-node-id="1:242">
      <p className="relative shrink-0 w-full" data-node-id="1:243">
        Landscape
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:244">
        2025
      </p>
    </div>
  );
}

function ProjectInformationTablet6() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] h-[46px] items-start pl-[10px] relative shrink-0 w-[180px]" data-name="Project information" data-node-id="1:240">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[#273026] text-[14px] tracking-[-0.02em] whitespace-nowrap" data-node-id="1:241">
        Ornamental plant detail
      </p>
      <ProjectDetailsTablet7 />
    </div>
  );
}

function ImageBlock1Tablet3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-w-px relative" data-name="Image block 1" data-node-id="1:237">
      <Frame1Tablet />
      <ProjectInformationTablet6 />
    </div>
  );
}

function ProjectDetailsTablet8() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start leading-[1.1] relative shrink-0 text-[#4e6d0b] text-[12px] w-full" data-name="Project details" data-node-id="1:249">
      <p className="relative shrink-0 w-full" data-node-id="1:250">
        Architecture + Landscape
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:251">
        2025
      </p>
    </div>
  );
}

function ImageBlock2ContainTablet() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] h-[52px] items-start px-[10px] relative shrink-0 tracking-[-0.02em] w-[180px]" data-name="Image block 2 contain" data-node-id="1:247">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[#273026] text-[14px] whitespace-nowrap" data-node-id="1:248">
        Meticulous lawn detail
      </p>
      <ProjectDetailsTablet8 />
    </div>
  );
}

function ImageBlock2Tablet6() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-[400px]" data-name="Image block 2" data-node-id="1:245">
      <div className="h-[300px] relative shrink-0 w-[400px]" data-name="image 207" data-node-id="1:246">
        <SiteImage alt="green garden with ponds and fountains" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage207} />
      </div>
      <ImageBlock2ContainTablet />
    </div>
  );
}

function Row4Tablet() {
  return (
    <div className="content-stretch flex items-start max-w-[1500px] pb-[100px] relative shrink-0 w-full" data-name="Row 4" data-node-id="1:236">
      <ImageBlock1Tablet3 />
      <ImageBlock2Tablet6 />
    </div>
  );
}

function ProjectDetailsTablet9() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start relative shrink-0 text-[#4e6d0b] text-[12px] w-full" data-name="Project details" data-node-id="1:257">
      <p className="relative shrink-0 w-full" data-node-id="1:258">
        Garden design, planting, floral installations
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:259">
        2025
      </p>
    </div>
  );
}

function ProjectInformationTablet7() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[1.1] pt-[10px] px-[10px] relative shrink-0 tracking-[-0.02em]" data-name="Project information" data-node-id="1:255">
      <p className="font-['Geist:Regular',sans-serif] font-normal relative shrink-0 text-[#273026] text-[18px] whitespace-nowrap" data-node-id="1:256">
        Garden artistry in full bloom
      </p>
      <ProjectDetailsTablet9 />
    </div>
  );
}

function ImageBlock1Tablet4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Image block 1" data-node-id="1:253">
      <div className="h-[403.036px] relative shrink-0 w-[539.007px]" data-name="Image" data-node-id="1:254">
        <SiteImage alt="brick road with flowers on the side" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage8} />
      </div>
      <ProjectInformationTablet7 />
    </div>
  );
}

function ProjectDetailsTablet10() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start leading-none relative shrink-0 text-[#4e6d0b] text-[10px] tracking-[-0.01em] w-full" data-name="Project details" data-node-id="1:265">
      <p className="relative shrink-0 w-full" data-node-id="1:266">
        Landscape
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:267">
        2025
      </p>
    </div>
  );
}

function ProjectInformationTablet8() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] h-[46px] items-start px-[10px] relative shrink-0 w-[260.993px]" data-name="Project information" data-node-id="1:263">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[#273026] text-[14px] tracking-[-0.02em] whitespace-nowrap" data-node-id="1:264">
        Elegant rose blooms
      </p>
      <ProjectDetailsTablet10 />
    </div>
  );
}

function ImageBlock2Tablet8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-center justify-center min-w-px relative" data-name="Image block 2" data-node-id="1:261">
      <div className="h-[200.78px] relative shrink-0 w-[260.993px]" data-name="Image" data-node-id="1:262">
        <SiteImage alt="close-up of green plant" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage9} />
      </div>
      <ProjectInformationTablet8 />
    </div>
  );
}

function ImageBlock2Tablet7() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[260.993px]" data-name="Image block 2" data-node-id="1:260">
      <ImageBlock2Tablet8 />
    </div>
  );
}

function Row5Tablet() {
  return (
    <div className="content-stretch flex items-start max-w-[1500px] pb-[100px] relative shrink-0 w-full" data-name="Row 5" data-node-id="1:252">
      <ImageBlock1Tablet4 />
      <ImageBlock2Tablet7 />
    </div>
  );
}

function MainTablet() {
  return (
    <main className="content-stretch flex flex-col items-start relative shrink-0 w-full" tabIndex={-1} data-name="Main" data-node-id="1:180">
      <Row1Tablet />
      <Row2Tablet />
      <Row3Tablet />
      <Row4Tablet />
      <Row5Tablet />
    </main>
  );
}

function FooterMainLinksTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start leading-[0] relative shrink-0 text-[0px] w-[297px]" data-name="Footer main links" data-node-id="1:272">
      <a className="block cursor-pointer relative shrink-0" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-node-id="1:273">
        <p className="leading-[1.3] text-[16px]">Company</p>
      </a>
      <a className="block cursor-pointer relative shrink-0" href="/services" target="_self" data-node-id="1:274">
        <p className="leading-[1.3] text-[16px]">Services</p>
      </a>
      <a className="block relative shrink-0" href="/gallery" target="_self" data-node-id="1:275">
        <p className="cursor-pointer leading-[1.3] text-[16px]">Gallery</p>
      </a>
    </div>
  );
}

function SecondRowTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0" data-name="Second row" data-node-id="1:278">
      <p className="leading-[1.3] relative shrink-0" data-node-id="1:279">
        hello@figma.com
      </p>
      <a className="block leading-[0] relative shrink-0" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-node-id="1:280">
        <p className="cursor-pointer leading-[1.3]">(646) 555-4561</p>
      </a>
    </div>
  );
}

function FooterContactInfoTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 text-[14px]" data-name="Footer contact info" data-node-id="1:276">
      <div className="leading-[0] relative shrink-0" data-node-id="1:277">
        <p className="leading-[1.3] mb-0">
          4827 Candyland Lane
          <br aria-hidden />
          Raleigh
        </p>
        <p className="leading-[1.3]">NC 27609</p>
      </div>
      <SecondRowTablet />
    </div>
  );
}

function FooterTopItemsTablet() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Geist:Regular',sans-serif] font-normal items-start justify-between relative shrink-0 text-white tracking-[-0.02em] w-full whitespace-nowrap" data-name="Footer top items" data-node-id="1:271">
      <FooterMainLinksTablet />
      <FooterContactInfoTablet />
    </div>
  );
}

function FooterHeadTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[150px] items-start relative shrink-0 w-full" data-name="Footer head" data-node-id="1:269">
      <a aria-label="ADP company logo, goes to homepage" className="block cursor-pointer h-[27.616px] relative shrink-0 w-[332.602px]" href="/" target="_self" data-name="Logo" data-node-id="1:270">
        <svg className="absolute block inset-0 size-full" fill="none" height="27.616" preserveAspectRatio="none" viewBox="0 0 332.602 27.616" width="332.602">
          <g id="Logo">
            <path d="M0 27.616L9.95732 0H14.4692L24.4265 27.616H20.7703L18.0087 19.7591H6.4178L3.6562 27.616H0ZM7.54578 16.4918H16.8808L12.2133 2.91718L7.54578 16.4918Z" fill="white" />
            <path d="M26.9147 27.616V23.2208H31.3099V27.616H26.9147Z" fill="white" />
            <path d="M158.101 27.616V0H166.658C170.911 0 174.178 1.20577 176.46 3.61731C178.768 6.00291 179.922 9.41278 179.922 13.8469C179.922 18.2551 178.794 21.652 176.538 24.0376C174.282 26.4232 171.067 27.616 166.892 27.616H158.101ZM161.446 24.3488H166.658C169.9 24.3488 172.337 23.4801 173.971 21.7427C175.604 19.9795 176.421 17.3475 176.421 13.8469C176.421 10.2944 175.604 7.6495 173.971 5.91216C172.337 4.14888 169.9 3.26724 166.658 3.26724H161.446V24.3488Z" fill="white" />
            <path d="M180.3 27.616V23.2208H184.695V27.616H180.3Z" fill="white" />
            <path d="M311.402 27.616V0H321.321C324.406 0 326.805 0.73902 328.516 2.21706C330.228 3.6951 331.083 5.74361 331.083 8.36259C331.083 10.1259 330.695 11.6558 329.917 12.9523C329.139 14.2229 328.024 15.1953 326.572 15.8695C325.119 16.5437 323.369 16.8808 321.321 16.8808H314.747V27.616H311.402ZM314.747 13.6135H321.321C323.395 13.6135 324.951 13.1727 325.988 12.2911C327.051 11.4094 327.583 10.0999 327.583 8.36259C327.583 6.67711 327.051 5.40651 325.988 4.55081C324.951 3.6951 323.395 3.26724 321.321 3.26724H314.747V13.6135Z" fill="white" />
            <path d="M328.207 27.616V23.2208H332.602V27.616H328.207Z" fill="white" />
          </g>
        </svg>
      </a>
      <FooterTopItemsTablet />
    </div>
  );
}

function FacebookTablet() {
  return (
    <a aria-label="Facebook" className="block h-[15.66px] relative shrink-0 w-[8.761px]" href="https://www.facebook.com/figmadesign/" target="_blank" rel="noopener noreferrer" data-name="Facebook" data-node-id="1:283">
      <svg className="absolute block inset-0 size-full" fill="none" height="15.6641" preserveAspectRatio="none" viewBox="0 0 8.76099 15.6641" width="8.76099">
        <g id="Facebook">
          <path d="M8.06598 8.98779L8.60518 6.05157H5.46667V5.01311C5.46667 3.46144 6.07539 2.86467 7.65093 2.86467C8.14032 2.86467 8.53419 2.87658 8.76099 2.90045V0.238755C8.3313 0.119379 7.28092 0 6.6722 0C3.46144 0 1.98137 1.51589 1.98137 4.78634V6.05157H0V8.98779H1.98137V15.3772C2.7248 15.5616 3.50214 15.6602 4.30257 15.6602C4.69668 15.6602 5.08502 15.6359 5.46667 15.5898V8.98779H8.06598Z" fill="white" id="Vector" />
        </g>
      </svg>
    </a>
  );
}

function InstagramTablet() {
  return (
    <a aria-label="Instagram" className="block relative shrink-0 size-[14.982px]" href="https://www.instagram.com/figma/" target="_blank" rel="noopener noreferrer" data-name="Instagram" data-node-id="1:285">
      <svg className="absolute block inset-0 size-full" fill="none" height="14.9818" preserveAspectRatio="none" viewBox="0 0 14.9818 14.9818" width="14.9818">
        <g clipPath="url(#clip0_0_266)" id="Instagram">
          <path d="M7.4517 0.15625C9.45348 0.15625 9.70405 0.165462 10.4898 0.200468C11.2747 0.236395 11.8099 0.360758 12.2788 0.543158C12.7634 0.731084 13.1752 0.983495 13.5842 1.39343C13.9941 1.80245 14.2465 2.21331 14.4345 2.69879C14.6169 3.16768 14.7412 3.7029 14.7771 4.48777C14.8122 5.27356 14.8214 5.52413 14.8214 7.52592C14.8214 9.5277 14.8122 9.77827 14.7771 10.5641C14.7412 11.3489 14.6169 11.8842 14.4345 12.353C14.2493 12.8448 13.9592 13.2903 13.5842 13.6584C13.1742 14.0683 12.7643 14.3208 12.2788 14.5087C11.8099 14.6911 11.2747 14.8154 10.4898 14.8514C9.70405 14.8873 9.45348 14.8956 7.4517 14.8956C5.44991 14.8956 5.19934 14.8864 4.41355 14.8514C3.62868 14.8154 3.09346 14.6911 2.62457 14.5087C2.1328 14.3235 1.68732 14.0334 1.31921 13.6584C0.944214 13.2903 0.654041 12.8448 0.468939 12.353C0.28654 11.8842 0.162176 11.3489 0.126249 10.5641C0.0912432 9.77827 0.0820312 9.5277 0.0820312 7.52592C0.0820312 5.52413 0.0912432 5.27356 0.126249 4.48777C0.162176 3.7029 0.28654 3.16768 0.468939 2.69879C0.656865 2.21423 0.909276 1.80245 1.31921 1.39343C1.72823 0.983495 2.13909 0.731084 2.62457 0.543158C3.09346 0.360758 3.62868 0.236395 4.41355 0.200468C5.19934 0.165462 5.44991 0.15625 7.4517 0.15625ZM7.4517 1.48371C5.484 1.48371 5.25001 1.492 4.47343 1.52701C3.75489 1.56017 3.36522 1.67993 3.10544 1.78126C2.76091 1.91484 2.51586 2.07421 2.25793 2.33214C1.99999 2.59008 1.84062 2.83512 1.70704 3.17966C1.60571 3.43944 1.48595 3.82911 1.45279 4.54765C1.41778 5.32515 1.40949 5.55822 1.40949 7.52592C1.40949 9.49362 1.41778 9.7276 1.45279 10.5042C1.48595 11.2227 1.60571 11.6124 1.70704 11.8722C1.84062 12.2167 1.99999 12.4618 2.25793 12.7197C2.51586 12.9776 2.76091 13.137 3.10544 13.2706C3.36522 13.3719 3.75489 13.4917 4.47343 13.5248C5.25093 13.5598 5.484 13.5681 7.4517 13.5681C9.4194 13.5681 9.65339 13.5598 10.43 13.5248C11.1485 13.4917 11.5382 13.3719 11.798 13.2706C12.1425 13.137 12.3875 12.9776 12.6455 12.7197C12.9034 12.4618 13.0628 12.2167 13.1964 11.8722C13.2977 11.6124 13.4174 11.2227 13.4506 10.5042C13.4856 9.72668 13.4939 9.49362 13.4939 7.52592C13.4939 5.55822 13.4856 5.32423 13.4506 4.54765C13.4174 3.82911 13.2977 3.43944 13.1964 3.17966C13.0783 2.85955 12.8901 2.56995 12.6455 2.33214C12.4077 2.08749 12.1181 1.89925 11.798 1.78126C11.5382 1.67993 11.1485 1.56017 10.43 1.52701C9.65246 1.492 9.4194 1.48371 7.4517 1.48371ZM7.45354 9.91645C7.76777 9.91645 8.07893 9.85456 8.36924 9.73431C8.65955 9.61406 8.92334 9.4378 9.14553 9.21561C9.36773 8.99341 9.54398 8.72963 9.66424 8.43931C9.78449 8.149 9.84638 7.83785 9.84638 7.52361C9.84638 7.20938 9.78449 6.89823 9.66424 6.60791C9.54398 6.3176 9.36773 6.05382 9.14553 5.83162C8.92334 5.60943 8.65955 5.43317 8.36924 5.31292C8.07893 5.19267 7.76777 5.13077 7.45354 5.13077C6.81892 5.13077 6.21029 5.38288 5.76155 5.83162C5.3128 6.28037 5.0607 6.88899 5.0607 7.52361C5.0607 8.15823 5.3128 8.76686 5.76155 9.21561C6.21029 9.66435 6.81892 9.91645 7.45354 9.91645ZM7.45354 3.8374C7.93762 3.8374 8.41696 3.93275 8.86419 4.118C9.31143 4.30325 9.71779 4.57477 10.0601 4.91707C10.4024 5.25936 10.6739 5.66573 10.8592 6.11296C11.0444 6.56019 11.1398 7.03953 11.1398 7.52361C11.1398 8.0077 11.0444 8.48703 10.8592 8.93427C10.6739 9.3815 10.4024 9.78787 10.0601 10.1302C9.71779 10.4725 9.31143 10.744 8.86419 10.9292C8.41696 11.1145 7.93762 11.2098 7.45354 11.2098C6.4759 11.2098 5.53829 10.8215 4.84699 10.1302C4.15569 9.43886 3.76733 8.50126 3.76733 7.52361C3.76733 6.54597 4.15569 5.60837 4.84699 4.91707C5.53829 4.22577 6.4759 3.8374 7.45354 3.8374ZM12.0614 3.8374C12.0614 4.08172 11.9644 4.31603 11.7916 4.48879C11.6188 4.66155 11.3845 4.75861 11.1402 4.75861C10.8959 4.75861 10.6616 4.66155 10.4888 4.48879C10.3161 4.31603 10.219 4.08172 10.219 3.8374C10.219 3.59308 10.3161 3.35877 10.4888 3.18601C10.6616 3.01325 10.8959 2.91619 11.1402 2.91619C11.3845 2.91619 11.6188 3.01325 11.7916 3.18601C11.9644 3.35877 12.0614 3.59308 12.0614 3.8374Z" fill="white" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_0_266">
            <rect fill="white" height="14.9818" width="14.9818" />
          </clipPath>
        </defs>
      </svg>
    </a>
  );
}

function TikTokTablet() {
  return (
    <a aria-label="Watch us on TikTok" className="block overflow-clip relative shrink-0 size-[14.982px]" href="https://www.instagram.com/figma/" target="_blank" rel="noopener noreferrer" data-name="TikTok" data-node-id="1:287">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[15.038px] left-[calc(50%+0.33px)] top-[calc(50%-0.1px)] w-[13.033px]" data-name="Vector" data-node-id="1:288">
        <svg className="absolute block inset-0 size-full" fill="none" height="15.0376" preserveAspectRatio="none" viewBox="0 0 13.0333 15.0376" width="13.0333">
          <path d="M11.4102 3.21601C11.3087 3.16356 11.2099 3.10605 11.1142 3.04372C10.8358 2.85966 10.5805 2.64278 10.3539 2.39776C9.78686 1.74898 9.57509 1.0908 9.49708 0.629983H9.50022C9.43506 0.247482 9.462 0 9.46607 0H6.88348V9.98637C6.88348 10.1205 6.88348 10.253 6.87785 10.3839C6.87785 10.4002 6.87628 10.4152 6.87534 10.4328C6.87534 10.44 6.87534 10.4475 6.87377 10.455C6.87377 10.4569 6.87377 10.4588 6.87377 10.4607C6.84655 10.819 6.73169 11.1651 6.5393 11.4686C6.34691 11.7721 6.08288 12.0237 5.77044 12.2012C5.44481 12.3864 5.07652 12.4836 4.70188 12.4831C3.49862 12.4831 2.52341 11.502 2.52341 10.2902C2.52341 9.07852 3.49862 8.09736 4.70188 8.09736C4.92966 8.09715 5.15602 8.133 5.37259 8.20356L5.37572 5.57399C4.71829 5.48906 4.05038 5.54131 3.41415 5.72744C2.77792 5.91356 2.18716 6.22952 1.67915 6.65539C1.23402 7.04215 0.859794 7.50363 0.573316 8.01905C0.464299 8.20701 0.0529774 8.9623 0.00316773 10.1881C-0.0281591 10.8839 0.180791 11.6047 0.28041 11.9026V11.9089C0.343064 12.0843 0.585847 12.683 0.981505 13.1877C1.30055 13.5925 1.67749 13.9481 2.10019 14.2431V14.2368L2.10645 14.2431C3.35671 15.0926 4.74292 15.0369 4.74292 15.0369C4.98288 15.0272 5.78673 15.0369 6.6996 14.6043C7.71208 14.1247 8.28849 13.4101 8.28849 13.4101C8.65674 12.9831 8.94955 12.4965 9.15437 11.9712C9.38807 11.3569 9.46607 10.6201 9.46607 10.3256V5.02765C9.4974 5.04644 9.91467 5.32243 9.91467 5.32243C9.91467 5.32243 10.5158 5.70775 11.4538 5.95868C12.1267 6.13724 13.0333 6.17484 13.0333 6.17484V3.61105C12.7156 3.64551 12.0706 3.54526 11.4102 3.21601Z" fill="white" id="Vector" />
        </svg>
      </div>
    </a>
  );
}

function YouTubeTablet() {
  return (
    <a aria-label="YouTube" className="block h-[11.587px] relative shrink-0 w-[17.721px]" href="https://www.youtube.com/figmadesign" target="_blank" rel="noopener noreferrer" data-name="YouTube" data-node-id="1:289">
      <svg className="absolute block inset-0 size-full" fill="none" height="11.587" preserveAspectRatio="none" viewBox="0 0 17.7213 11.587" width="17.7213">
        <g clipPath="url(#clip0_0_247)" id="YouTube">
          <path d="M17.0119 1.8873C16.8159 1.18867 16.2384 0.638671 15.5048 0.452181C14.1776 0.113281 8.84796 0.113281 8.84796 0.113281C8.84796 0.113281 3.51928 0.113281 2.19113 0.452181C1.45748 0.638671 0.880021 1.18867 0.684065 1.8873C0.328125 3.15202 0.328125 5.79317 0.328125 5.79317C0.328125 5.79317 0.328125 8.43432 0.684065 9.69904C0.880021 10.3977 1.45748 10.9477 2.19113 11.1342C3.51833 11.4731 8.84796 11.4731 8.84796 11.4731C8.84796 11.4731 14.1766 11.4731 15.5048 11.1342C16.2384 10.9477 16.8159 10.3977 17.0119 9.69904C17.3678 8.43432 17.3678 5.79317 17.3678 5.79317C17.3678 5.79317 17.3678 3.15202 17.0119 1.8873ZM6.95466 2.95323L12.6346 5.79317L6.95466 8.63312V2.95323Z" fill="white" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_0_247">
            <rect fill="white" height="11.587" width="17.7213" />
          </clipPath>
        </defs>
      </svg>
    </a>
  );
}

function SocialsTablet() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[11.977px] items-center relative shrink-0" data-name="Socials" data-node-id="1:282">
      <FacebookTablet />
      <InstagramTablet />
      <TikTokTablet />
      <YouTubeTablet />
    </div>
  );
}

function CopyrightTablet() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Copyright" data-node-id="1:291">
      <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-none relative shrink-0 text-[14px] text-white tracking-[-0.01em] whitespace-pre" data-node-id="1:292">{`© 2026  All Rights Reserved`}</p>
    </div>
  );
}

function FooterBottomTablet() {
  return (
    <div className="content-stretch flex items-end justify-between py-[40px] relative shrink-0 w-full" data-name="Footer bottom" data-node-id="1:281">
      <SocialsTablet />
      <CopyrightTablet />
    </div>
  );
}

function FooterSectionTablet() {
  return (
    <footer className="bg-[#1d231c] relative shrink-0 w-full" data-name="Footer section" data-node-id="1:268">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[241px] items-center pt-[40px] px-[40px] relative size-full">
          <FooterHeadTablet />
          <FooterBottomTablet />
        </div>
      </div>
    </footer>
  );
}

function TabletTablet() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-1_176" data-height="4526.94189453125" data-name="Tablet" data-node-id="1:176" data-width="800">
      <NavigationContainerTablet />
      <HeaderSectionTablet />
      <GalleryTitleTablet />
      <MainTablet />
      <FooterSectionTablet />
    </div>
  );
}

function ADesktop() {
  return (
    <div className="h-[20px] relative shrink-0 w-[24.557px]" data-name="A" data-node-id="I1:175;1:848">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 24.5567 20" width="24.5567">
        <g clipPath="url(#clip0_0_258)" id="A">
          <path d="M0 20L7.21167 0H10.4792L17.6908 20H15.0425L13.0425 14.31H4.6475L2.6475 20H0ZM5.465 11.9433H12.2258L8.845 2.1125L5.465 11.9433Z" fill="#1D231C" id="Vector" />
          <path d="M21.3732 20V16.8167H24.5566V20H21.3732Z" fill="#1D231C" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_0_258">
            <rect fill="white" height="20" width="24.5567" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function LogoDesktop() {
  return (
    <a aria-label="ADP company logo, goes to homepage" className="content-stretch cursor-pointer flex flex-[1_0_0] gap-[24px] items-center max-w-[800px] min-w-px relative" href="/" target="_self" data-name="Logo" data-node-id="I1:175;1:847">
      <ADesktop />
    </a>
  );
}

function MobileNavBarDesktop() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-name="Mobile nav bar" data-node-id="I1:175;1:846">
      <LogoDesktop />
    </div>
  );
}

function Link1Desktop() {
  return (
    <div className="content-stretch flex items-center justify-end py-[8px] relative shrink-0 w-full" data-name="Link 1" data-node-id="I1:175;1:858">
      <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-[1.1] relative shrink-0 text-[24px] text-black text-right tracking-[-0.02em] whitespace-nowrap" data-node-id="I1:175;1:859">
        Gallery
      </p>
    </div>
  );
}

function Link2Desktop() {
  return (
    <a className="content-stretch cursor-pointer flex items-center justify-end py-[8px] relative shrink-0 w-full" href="/services" target="_self" data-name="Link 2" data-node-id="I1:175;1:860">
      <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-[1.1] relative shrink-0 text-[24px] text-black text-right tracking-[-0.02em] whitespace-nowrap" data-node-id="I1:175;1:861">
        Services
      </p>
    </a>
  );
}

function Link3Desktop() {
  return (
    <a className="content-stretch cursor-pointer flex items-center justify-end py-[8px] relative shrink-0 w-full" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-name="Link 3" data-node-id="I1:175;1:862">
      <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-[1.1] relative shrink-0 text-[24px] text-black text-right tracking-[-0.02em] whitespace-nowrap" data-node-id="I1:175;1:863">
        Get a Quote
      </p>
    </a>
  );
}

function MobileNavLinksDesktop() {
  return (
    <nav className="content-stretch flex flex-col items-end relative shrink-0 w-[355px]" data-name="Mobile nav links" data-node-id="I1:175;1:857">
      <Link1Desktop />
      <Link2Desktop />
      <Link3Desktop />
    </nav>
  );
}

function NavigationContainerDesktop() {
  return (
    <header className="bg-white fixed left-0 right-0 top-0 z-[9999]" data-name="Navigation container" data-node-id="1:175">
      <div className="content-stretch flex gap-[16px] items-start p-[16px] relative size-full">
        <MobileNavBarDesktop />
        <MobileNavLinksDesktop />
      </div>
    </header>
  );
}

function HeaderSectionDesktop() {
  return (
    <div className="h-[61px] max-w-[1500px] relative shrink-0 w-full" data-name="Header section" data-node-id="1:59">
      <div className="flex flex-row items-center max-w-[inherit] size-full">
        <div className="content-stretch flex items-center max-w-[inherit] px-[10px] relative size-full">
          <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-none relative shrink-0 text-[14px] text-black tracking-[-0.01em] whitespace-nowrap" data-node-id="4:1438">
            ​
          </p>
        </div>
      </div>
    </div>
  );
}

function GalleryTitleDesktop() {
  return (
    <div className="relative shrink-0 w-full" data-name="Gallery title" data-node-id="1:60">
      <div aria-hidden className="absolute border-[#273026] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pb-[20px] pt-[76px] px-[16px] relative size-full">
          <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[#273026] text-[16px] tracking-[-0.02em] whitespace-nowrap" data-node-id="1:61">
            GALLERY
          </p>
        </div>
      </div>
    </div>
  );
}

function ProjectDetailsDesktop() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start relative shrink-0 text-[#4e6d0b] text-[12px] w-full" data-name="Project details" data-node-id="1:68">
      <p className="relative shrink-0 w-full" data-node-id="1:69">
        Planting design, plant selection
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:70">
        2025
      </p>
    </div>
  );
}

function ContentDesktop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[1.1] relative shrink-0 tracking-[-0.02em] w-[180px]" data-name="Content" data-node-id="1:66">
      <p className="font-['Geist:Regular',sans-serif] font-normal relative shrink-0 text-[#273026] text-[24px] w-full" data-node-id="1:67">
        Stone and foliage harmony
      </p>
      <ProjectDetailsDesktop />
    </div>
  );
}

function ImageBlock1Desktop() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-start min-w-px relative" data-name="Image block 1" data-node-id="1:64">
      <div className="h-[403.036px] relative shrink-0 w-[538.677px]" data-name="Image" data-node-id="1:65">
        <SiteImage alt="Concrete staircase" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
      </div>
      <ContentDesktop />
    </div>
  );
}

function ProjectDetailsDesktop1() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start leading-[1.1] relative shrink-0 text-[#4e6d0b] text-[12px] w-full" data-name="Project details" data-node-id="1:76">
      <p className="relative shrink-0 w-full" data-node-id="1:77">
        Landscape
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:78">
        2025
      </p>
    </div>
  );
}

function ProjectInformationDesktop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start relative shrink-0 tracking-[-0.02em] w-[180px]" data-name="Project information" data-node-id="1:74">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[#273026] text-[16px] w-[136.111px]" data-node-id="1:75">
        Enduring conifer beauty
      </p>
      <ProjectDetailsDesktop1 />
    </div>
  );
}

function ImageBlock2Desktop() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start pr-[50px] relative shrink-0" data-name="Image block 2" data-node-id="1:72">
      <div className="relative shrink-0 size-[200.781px]" data-name="Image" data-node-id="1:73">
        <SiteImage alt="close-up of pine needles" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
      </div>
      <ProjectInformationDesktop />
    </div>
  );
}

function ProjectDetailsDesktop2() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start leading-[1.1] relative shrink-0 text-[#4e6d0b] text-[12px] w-full" data-name="Project details" data-node-id="1:83">
      <p className="relative shrink-0 w-full" data-node-id="1:84">
        Landscape
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:85">
        2025
      </p>
    </div>
  );
}

function ProjectInformationDesktop1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Project information" data-node-id="1:81">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start pt-[8px] px-[10px] relative size-full tracking-[-0.02em]">
        <p className="font-['Geist:Regular',sans-serif] font-normal h-[42px] leading-[1.3] relative shrink-0 text-[#273026] text-[16px] w-[136px]" data-node-id="1:82">
          Classic hydrangea accents
        </p>
        <ProjectDetailsDesktop2 />
      </div>
    </div>
  );
}

function ImageBlock2Desktop1() {
  return (
    <div className="content-stretch flex flex-col h-[286.78px] items-start relative shrink-0 w-[200.78px]" data-name="Image block 2" data-node-id="1:79">
      <div className="aspect-[198/198] relative shrink-0 w-full" data-name="Image" data-node-id="1:80">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <SiteImage alt="backyard of modernist home" className="absolute h-[125.63%] left-0 max-w-none top-[-16.33%] w-[100.51%]" src={imgImage2} />
        </div>
      </div>
      <ProjectInformationDesktop1 />
    </div>
  );
}

function ImageBlockPairDesktop() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[451.56px]" data-name="Image block pair" data-node-id="1:71">
      <ImageBlock2Desktop />
      <ImageBlock2Desktop1 />
    </div>
  );
}

function Row1Desktop() {
  return (
    <div className="content-stretch flex items-start justify-between max-w-[1500px] pb-[100px] pt-[8px] relative shrink-0 w-full" data-name="Row 1" data-node-id="1:63">
      <ImageBlock1Desktop />
      <ImageBlockPairDesktop />
    </div>
  );
}

function ProjectDetailsDesktop3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start relative shrink-0 tracking-[-0.02em] w-full" data-name="Project details" data-node-id="1:91">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[#273026] text-[16px] whitespace-nowrap" data-node-id="1:92">
        Ornamental plant detail
      </p>
      <p className="font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium leading-[1.1] min-w-full relative shrink-0 text-[#4e6d0b] text-[12px] w-[min-content]" data-node-id="1:93">
        Landscape
      </p>
      <p className="font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium leading-[1.1] min-w-full relative shrink-0 text-[#4e6d0b] text-[12px] w-[min-content]" data-node-id="1:94">
        2025
      </p>
    </div>
  );
}

function ProjectInformationDesktop2() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] h-[265.78px] items-start relative shrink-0 w-[200.78px]" data-name="Project information" data-node-id="1:89">
      <div className="relative shrink-0 size-[200.78px]" data-name="Image" data-node-id="1:90">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <SiteImage alt="close-up of flowers on vine" className="absolute h-[133.76%] left-[-3.51%] max-w-none top-[-13.58%] w-[107.01%]" src={imgImage4} />
        </div>
      </div>
      <ProjectDetailsDesktop3 />
    </div>
  );
}

function ImageBlock2Desktop3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[265.78px] items-center justify-center min-w-px relative" data-name="Image block 2" data-node-id="1:88">
      <ProjectInformationDesktop2 />
    </div>
  );
}

function ImageBlock2Desktop2() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[640px]" data-name="Image block 2" data-node-id="1:87">
      <ImageBlock2Desktop3 />
    </div>
  );
}

function ProjectDetailsDesktop4() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start relative shrink-0 text-[#4e6d0b] text-[12px] w-full" data-name="Project details" data-node-id="1:98">
      <p className="relative shrink-0 w-full" data-node-id="1:99">
        Planting design
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:100">
        2025
      </p>
    </div>
  );
}

function ProjectInformationDesktop3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[1.1] py-[10px] relative shrink-0 tracking-[-0.02em] w-[180px]" data-name="Project information" data-node-id="1:96">
      <p className="font-['Geist:Regular',sans-serif] font-normal relative shrink-0 text-[#273026] text-[24px] w-full" data-node-id="1:97">
        Lush, layered textures
      </p>
      <ProjectDetailsDesktop4 />
    </div>
  );
}

function ImageBlock1Desktop1() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-[640px]" data-name="Image block 1" data-node-id="1:95">
      <ProjectInformationDesktop3 />
      <div className="h-[403px] relative shrink-0 w-[450px]" data-name="Image" data-node-id="1:101">
        <SiteImage alt="pool in green garden" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage3} />
      </div>
    </div>
  );
}

function Row2Desktop() {
  return (
    <div className="content-stretch flex items-end max-w-[1500px] pb-[100px] relative shrink-0 w-full" data-name="Row 2" data-node-id="1:86">
      <ImageBlock2Desktop2 />
      <ImageBlock1Desktop1 />
    </div>
  );
}

function ProjectDetailsDesktop5() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start relative shrink-0 text-[#4e6d0b] text-[12px] w-full" data-name="Project details" data-node-id="1:107">
      <p className="relative shrink-0 w-full" data-node-id="1:108">
        Water feature design and installation
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:109">
        2025
      </p>
    </div>
  );
}

function ProjectInformationDesktop4() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[1.1] py-[10px] relative shrink-0 tracking-[-0.02em] w-[180px]" data-name="Project information" data-node-id="1:105">
      <p className="font-['Geist:Regular',sans-serif] font-normal relative shrink-0 text-[#273026] text-[24px] w-full" data-node-id="1:106">
        Structured garden elegance
      </p>
      <ProjectDetailsDesktop5 />
    </div>
  );
}

function ImageBlock1Desktop2() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-[640px]" data-name="Image block 1" data-node-id="1:103">
      <div className="h-[403px] relative shrink-0 w-[450px]" data-name="Image" data-node-id="1:104">
        <SiteImage alt="pool in green garden" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage5} />
      </div>
      <ProjectInformationDesktop4 />
    </div>
  );
}

function ProjectDetailsDesktop6() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start relative shrink-0 tracking-[-0.02em] w-full" data-name="Project details" data-node-id="1:114">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[#273026] text-[16px] whitespace-nowrap" data-node-id="1:115">
        Elegant rose blooms
      </p>
      <p className="font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium leading-[1.1] min-w-full relative shrink-0 text-[#4e6d0b] text-[12px] w-[min-content]" data-node-id="1:116">
        Landscape
      </p>
      <p className="font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium leading-[1.1] min-w-full relative shrink-0 text-[#4e6d0b] text-[12px] w-[min-content]" data-node-id="1:117">
        2025
      </p>
    </div>
  );
}

function ProjectInformationDesktop5() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] h-[265.78px] items-start relative shrink-0 w-[200.78px]" data-name="Project information" data-node-id="1:112">
      <div className="relative shrink-0 size-[200.78px]" data-name="Image" data-node-id="1:113">
        <SiteImage alt="close-up of flowers on vine" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage6} />
      </div>
      <ProjectDetailsDesktop6 />
    </div>
  );
}

function ImageBlock2Desktop5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[265.78px] items-center justify-center min-w-px relative" data-name="Image block 2" data-node-id="1:111">
      <ProjectInformationDesktop5 />
    </div>
  );
}

function ImageBlock2Desktop4() {
  return (
    <div className="content-stretch flex items-center justify-center pr-[74px] relative shrink-0 w-[640px]" data-name="Image block 2" data-node-id="1:110">
      <ImageBlock2Desktop5 />
    </div>
  );
}

function Row3Desktop() {
  return (
    <div className="content-stretch flex items-end max-w-[1500px] pb-[100px] relative shrink-0 w-full" data-name="Row 3" data-node-id="1:102">
      <ImageBlock1Desktop2 />
      <ImageBlock2Desktop4 />
    </div>
  );
}

function Frame1Desktop() {
  return (
    <div className="content-stretch flex h-[212.1px] items-start relative shrink-0" data-node-id="1:120">
      <div className="relative shrink-0 size-[212.1px]" data-name="Image" data-node-id="1:121">
        <SiteImage alt="fountain in lush environment" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage7} />
      </div>
    </div>
  );
}

function ProjectDetailsDesktop7() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start leading-none relative shrink-0 text-[#4e6d0b] text-[10px] tracking-[-0.01em] w-full" data-name="Project details" data-node-id="1:124">
      <p className="relative shrink-0 w-full" data-node-id="1:125">
        Landscape
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:126">
        2025
      </p>
    </div>
  );
}

function ProjectInformationDesktop6() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] h-[76px] items-start relative shrink-0 w-[180px]" data-name="Project information" data-node-id="1:122">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[#273026] text-[16px] tracking-[-0.02em] whitespace-nowrap" data-node-id="1:123">
        Ornamental plant detail
      </p>
      <ProjectDetailsDesktop7 />
    </div>
  );
}

function ImageBlock1Desktop3() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 w-[635px]" data-name="Image block 1" data-node-id="1:119">
      <Frame1Desktop />
      <ProjectInformationDesktop6 />
    </div>
  );
}

function ProjectDetailsDesktop8() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start leading-[1.1] relative shrink-0 text-[#4e6d0b] text-[12px] w-full" data-name="Project details" data-node-id="1:131">
      <p className="relative shrink-0 w-full" data-node-id="1:132">
        Architecture + Landscape
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:133">
        2025
      </p>
    </div>
  );
}

function ImageBlock2ContainDesktop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] h-[86px] items-start pr-[10px] relative shrink-0 tracking-[-0.02em] w-[180px]" data-name="Image block 2 contain" data-node-id="1:129">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[#273026] text-[16px] whitespace-nowrap" data-node-id="1:130">
        Meticulous lawn detail
      </p>
      <ProjectDetailsDesktop8 />
    </div>
  );
}

function ImageBlock2Desktop6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-start min-w-px relative" data-name="Image block 2" data-node-id="1:127">
      <div className="relative self-stretch shrink-0 w-full max-w-[375px]" data-name="image 207" data-node-id="1:128">
        <SiteImage alt="green garden with ponds and fountains" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage207} />
      </div>
      <ImageBlock2ContainDesktop />
    </div>
  );
}

function Row4Desktop() {
  return (
    <div className="content-stretch flex gap-[10px] items-start max-w-[1500px] pb-[100px] relative shrink-0 w-full" data-name="Row 4" data-node-id="1:118">
      <ImageBlock1Desktop3 />
      <ImageBlock2Desktop6 />
    </div>
  );
}

function ProjectDetailsDesktop9() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start relative shrink-0 text-[#4e6d0b] text-[12px] w-full" data-name="Project details" data-node-id="1:139">
      <p className="relative shrink-0 w-full" data-node-id="1:140">
        Garden design, planting, floral installations
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:141">
        2025
      </p>
    </div>
  );
}

function ProjectInformationDesktop7() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[1.1] relative shrink-0 tracking-[-0.02em] w-[180px]" data-name="Project information" data-node-id="1:137">
      <p className="font-['Geist:Regular',sans-serif] font-normal relative shrink-0 text-[#273026] text-[24px] w-full" data-node-id="1:138">
        Garden artistry in full bloom
      </p>
      <ProjectDetailsDesktop9 />
    </div>
  );
}

function ImageBlock1Desktop4() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0" data-name="Image block 1" data-node-id="1:135">
      <div className="h-[403.036px] relative shrink-0 w-[539.007px]" data-name="Image" data-node-id="1:136">
        <SiteImage alt="brick road with flowers on the side" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage8} />
      </div>
      <ProjectInformationDesktop7 />
    </div>
  );
}

function ProjectDetailsDesktop10() {
  return (
    <div className="content-stretch flex flex-col font-['Geist:Medium',sans-serif] [font-variation-settings:'wght'_500] font-medium gap-[2px] items-start leading-none relative shrink-0 text-[#4e6d0b] text-[10px] tracking-[-0.01em] w-full" data-name="Project details" data-node-id="1:147">
      <p className="relative shrink-0 w-full" data-node-id="1:148">
        Landscape
      </p>
      <p className="relative shrink-0 w-full" data-node-id="1:149">
        2025
      </p>
    </div>
  );
}

function ProjectInformationDesktop8() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] h-[76px] items-start relative shrink-0 w-[180px]" data-name="Project information" data-node-id="1:145">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[#273026] text-[16px] tracking-[-0.02em] whitespace-nowrap" data-node-id="1:146">
        Elegant rose blooms
      </p>
      <ProjectDetailsDesktop10 />
    </div>
  );
}

function ImageBlock2Desktop8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-center justify-center min-w-px relative" data-name="Image block 2" data-node-id="1:143">
      <div className="relative shrink-0 size-[200.78px]" data-name="Image" data-node-id="1:144">
        <SiteImage alt="close-up of green plant" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage9} />
      </div>
      <ProjectInformationDesktop8 />
    </div>
  );
}

function ImageBlock2Desktop7() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[550.99px]" data-name="Image block 2" data-node-id="1:142">
      <ImageBlock2Desktop8 />
    </div>
  );
}

function Row5Desktop() {
  return (
    <div className="content-stretch flex items-start max-w-[1500px] pb-[100px] relative shrink-0 w-full" data-name="Row 5" data-node-id="1:134">
      <ImageBlock1Desktop4 />
      <ImageBlock2Desktop7 />
    </div>
  );
}

function MainDesktop() {
  return (
    <main className="content-stretch flex flex-col items-start relative shrink-0 w-full" tabIndex={-1} data-name="Main" data-node-id="1:62">
      <Row1Desktop />
      <Row2Desktop />
      <Row3Desktop />
      <Row4Desktop />
      <Row5Desktop />
    </main>
  );
}

function FooterMainLinksDesktop() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start leading-[0] relative shrink-0 text-[0px] w-[297px]" data-name="Footer main links" data-node-id="1:154">
      <a className="block cursor-pointer relative shrink-0" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-node-id="1:155">
        <p className="leading-[1.3] text-[16px]">Company</p>
      </a>
      <a className="block cursor-pointer relative shrink-0" href="/services" target="_self" data-node-id="1:156">
        <p className="leading-[1.3] text-[16px]">Services</p>
      </a>
      <a className="block relative shrink-0" href="/gallery" target="_self" data-node-id="1:157">
        <p className="cursor-pointer leading-[1.3] text-[16px]">Gallery</p>
      </a>
    </div>
  );
}

function SecondRowDesktop() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0" data-name="Second row" data-node-id="1:160">
      <p className="leading-[1.3] relative shrink-0 text-[16px]" data-node-id="1:161">
        hello@figma.com
      </p>
      <a className="block leading-[0] relative shrink-0 text-[0px]" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-node-id="1:162">
        <p className="cursor-pointer leading-[1.3] text-[16px]">(646) 555-4561</p>
      </a>
    </div>
  );
}

function FooterContactInfoDesktop() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0" data-name="Footer contact info" data-node-id="1:158">
      <div className="leading-[0] relative shrink-0 text-[16px]" data-node-id="1:159">
        <p className="leading-[1.3] mb-0">
          4827 Candyland Lane
          <br aria-hidden />
          Raleigh
        </p>
        <p className="leading-[1.3]">NC 27609</p>
      </div>
      <SecondRowDesktop />
    </div>
  );
}

function FooterTopItemsDesktop() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Geist:Regular',sans-serif] font-normal items-start justify-between relative shrink-0 text-white tracking-[-0.02em] w-[557px] whitespace-nowrap" data-name="Footer top items" data-node-id="1:153">
      <FooterMainLinksDesktop />
      <FooterContactInfoDesktop />
    </div>
  );
}

function FooterHeadDesktop() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Footer head" data-node-id="1:151">
      <a aria-label="ADP company logo, goes to homepage" className="block cursor-pointer h-[27.616px] relative shrink-0 w-[332.602px]" href="/" target="_self" data-name="Logo" data-node-id="1:152">
        <svg className="absolute block inset-0 size-full" fill="none" height="27.616" preserveAspectRatio="none" viewBox="0 0 332.602 27.616" width="332.602">
          <g id="Logo">
            <path d="M0 27.616L9.95732 0H14.4692L24.4265 27.616H20.7703L18.0087 19.7591H6.4178L3.6562 27.616H0ZM7.54578 16.4918H16.8808L12.2133 2.91718L7.54578 16.4918Z" fill="white" />
            <path d="M26.9147 27.616V23.2208H31.3099V27.616H26.9147Z" fill="white" />
            <path d="M158.101 27.616V0H166.658C170.911 0 174.178 1.20577 176.46 3.61731C178.768 6.00291 179.922 9.41278 179.922 13.8469C179.922 18.2551 178.794 21.652 176.538 24.0376C174.282 26.4232 171.067 27.616 166.892 27.616H158.101ZM161.446 24.3488H166.658C169.9 24.3488 172.337 23.4801 173.971 21.7427C175.604 19.9795 176.421 17.3475 176.421 13.8469C176.421 10.2944 175.604 7.6495 173.971 5.91216C172.337 4.14888 169.9 3.26724 166.658 3.26724H161.446V24.3488Z" fill="white" />
            <path d="M180.3 27.616V23.2208H184.695V27.616H180.3Z" fill="white" />
            <path d="M311.402 27.616V0H321.321C324.406 0 326.805 0.73902 328.516 2.21706C330.228 3.6951 331.083 5.74361 331.083 8.36259C331.083 10.1259 330.695 11.6558 329.917 12.9523C329.139 14.2229 328.024 15.1953 326.572 15.8695C325.119 16.5437 323.369 16.8808 321.321 16.8808H314.747V27.616H311.402ZM314.747 13.6135H321.321C323.395 13.6135 324.951 13.1727 325.988 12.2911C327.051 11.4094 327.583 10.0999 327.583 8.36259C327.583 6.67711 327.051 5.40651 325.988 4.55081C324.951 3.6951 323.395 3.26724 321.321 3.26724H314.747V13.6135Z" fill="white" />
            <path d="M328.207 27.616V23.2208H332.602V27.616H328.207Z" fill="white" />
          </g>
        </svg>
      </a>
      <FooterTopItemsDesktop />
    </div>
  );
}

function FacebookDesktop() {
  return (
    <a aria-label="Facebook" className="block h-[15.66px] relative shrink-0 w-[8.761px]" href="https://www.facebook.com/figmadesign/" target="_blank" rel="noopener noreferrer" data-name="Facebook" data-node-id="1:165">
      <svg className="absolute block inset-0 size-full" fill="none" height="15.6641" preserveAspectRatio="none" viewBox="0 0 8.76099 15.6641" width="8.76099">
        <g id="Facebook">
          <path d="M8.06598 8.98779L8.60518 6.05157H5.46667V5.01311C5.46667 3.46144 6.07539 2.86467 7.65093 2.86467C8.14032 2.86467 8.53419 2.87658 8.76099 2.90045V0.238755C8.3313 0.119379 7.28092 0 6.6722 0C3.46144 0 1.98137 1.51589 1.98137 4.78634V6.05157H0V8.98779H1.98137V15.3772C2.7248 15.5616 3.50214 15.6602 4.30257 15.6602C4.69668 15.6602 5.08502 15.6359 5.46667 15.5898V8.98779H8.06598Z" fill="white" id="Vector" />
        </g>
      </svg>
    </a>
  );
}

function InstagramDesktop() {
  return (
    <a aria-label="Instagram" className="block relative shrink-0 size-[14.982px]" href="https://www.instagram.com/figma/" target="_blank" rel="noopener noreferrer" data-name="Instagram" data-node-id="1:167">
      <svg className="absolute block inset-0 size-full" fill="none" height="14.9818" preserveAspectRatio="none" viewBox="0 0 14.9818 14.9818" width="14.9818">
        <g clipPath="url(#clip0_0_266)" id="Instagram">
          <path d="M7.4517 0.15625C9.45348 0.15625 9.70405 0.165462 10.4898 0.200468C11.2747 0.236395 11.8099 0.360758 12.2788 0.543158C12.7634 0.731084 13.1752 0.983495 13.5842 1.39343C13.9941 1.80245 14.2465 2.21331 14.4345 2.69879C14.6169 3.16768 14.7412 3.7029 14.7771 4.48777C14.8122 5.27356 14.8214 5.52413 14.8214 7.52592C14.8214 9.5277 14.8122 9.77827 14.7771 10.5641C14.7412 11.3489 14.6169 11.8842 14.4345 12.353C14.2493 12.8448 13.9592 13.2903 13.5842 13.6584C13.1742 14.0683 12.7643 14.3208 12.2788 14.5087C11.8099 14.6911 11.2747 14.8154 10.4898 14.8514C9.70405 14.8873 9.45348 14.8956 7.4517 14.8956C5.44991 14.8956 5.19934 14.8864 4.41355 14.8514C3.62868 14.8154 3.09346 14.6911 2.62457 14.5087C2.1328 14.3235 1.68732 14.0334 1.31921 13.6584C0.944214 13.2903 0.654041 12.8448 0.468939 12.353C0.28654 11.8842 0.162176 11.3489 0.126249 10.5641C0.0912432 9.77827 0.0820312 9.5277 0.0820312 7.52592C0.0820312 5.52413 0.0912432 5.27356 0.126249 4.48777C0.162176 3.7029 0.28654 3.16768 0.468939 2.69879C0.656865 2.21423 0.909276 1.80245 1.31921 1.39343C1.72823 0.983495 2.13909 0.731084 2.62457 0.543158C3.09346 0.360758 3.62868 0.236395 4.41355 0.200468C5.19934 0.165462 5.44991 0.15625 7.4517 0.15625ZM7.4517 1.48371C5.484 1.48371 5.25001 1.492 4.47343 1.52701C3.75489 1.56017 3.36522 1.67993 3.10544 1.78126C2.76091 1.91484 2.51586 2.07421 2.25793 2.33214C1.99999 2.59008 1.84062 2.83512 1.70704 3.17966C1.60571 3.43944 1.48595 3.82911 1.45279 4.54765C1.41778 5.32515 1.40949 5.55822 1.40949 7.52592C1.40949 9.49362 1.41778 9.7276 1.45279 10.5042C1.48595 11.2227 1.60571 11.6124 1.70704 11.8722C1.84062 12.2167 1.99999 12.4618 2.25793 12.7197C2.51586 12.9776 2.76091 13.137 3.10544 13.2706C3.36522 13.3719 3.75489 13.4917 4.47343 13.5248C5.25093 13.5598 5.484 13.5681 7.4517 13.5681C9.4194 13.5681 9.65339 13.5598 10.43 13.5248C11.1485 13.4917 11.5382 13.3719 11.798 13.2706C12.1425 13.137 12.3875 12.9776 12.6455 12.7197C12.9034 12.4618 13.0628 12.2167 13.1964 11.8722C13.2977 11.6124 13.4174 11.2227 13.4506 10.5042C13.4856 9.72668 13.4939 9.49362 13.4939 7.52592C13.4939 5.55822 13.4856 5.32423 13.4506 4.54765C13.4174 3.82911 13.2977 3.43944 13.1964 3.17966C13.0783 2.85955 12.8901 2.56995 12.6455 2.33214C12.4077 2.08749 12.1181 1.89925 11.798 1.78126C11.5382 1.67993 11.1485 1.56017 10.43 1.52701C9.65246 1.492 9.4194 1.48371 7.4517 1.48371ZM7.45354 9.91645C7.76777 9.91645 8.07893 9.85456 8.36924 9.73431C8.65955 9.61406 8.92334 9.4378 9.14553 9.21561C9.36773 8.99341 9.54398 8.72963 9.66424 8.43931C9.78449 8.149 9.84638 7.83785 9.84638 7.52361C9.84638 7.20938 9.78449 6.89823 9.66424 6.60791C9.54398 6.3176 9.36773 6.05382 9.14553 5.83162C8.92334 5.60943 8.65955 5.43317 8.36924 5.31292C8.07893 5.19267 7.76777 5.13077 7.45354 5.13077C6.81892 5.13077 6.21029 5.38288 5.76155 5.83162C5.3128 6.28037 5.0607 6.88899 5.0607 7.52361C5.0607 8.15823 5.3128 8.76686 5.76155 9.21561C6.21029 9.66435 6.81892 9.91645 7.45354 9.91645ZM7.45354 3.8374C7.93762 3.8374 8.41696 3.93275 8.86419 4.118C9.31143 4.30325 9.71779 4.57477 10.0601 4.91707C10.4024 5.25936 10.6739 5.66573 10.8592 6.11296C11.0444 6.56019 11.1398 7.03953 11.1398 7.52361C11.1398 8.0077 11.0444 8.48703 10.8592 8.93427C10.6739 9.3815 10.4024 9.78787 10.0601 10.1302C9.71779 10.4725 9.31143 10.744 8.86419 10.9292C8.41696 11.1145 7.93762 11.2098 7.45354 11.2098C6.4759 11.2098 5.53829 10.8215 4.84699 10.1302C4.15569 9.43886 3.76733 8.50126 3.76733 7.52361C3.76733 6.54597 4.15569 5.60837 4.84699 4.91707C5.53829 4.22577 6.4759 3.8374 7.45354 3.8374ZM12.0614 3.8374C12.0614 4.08172 11.9644 4.31603 11.7916 4.48879C11.6188 4.66155 11.3845 4.75861 11.1402 4.75861C10.8959 4.75861 10.6616 4.66155 10.4888 4.48879C10.3161 4.31603 10.219 4.08172 10.219 3.8374C10.219 3.59308 10.3161 3.35877 10.4888 3.18601C10.6616 3.01325 10.8959 2.91619 11.1402 2.91619C11.3845 2.91619 11.6188 3.01325 11.7916 3.18601C11.9644 3.35877 12.0614 3.59308 12.0614 3.8374Z" fill="white" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_0_266">
            <rect fill="white" height="14.9818" width="14.9818" />
          </clipPath>
        </defs>
      </svg>
    </a>
  );
}

function TikTokDesktop() {
  return (
    <a aria-label="Watch us on TikTok" className="block overflow-clip relative shrink-0 size-[14.982px]" href="https://www.instagram.com/figma/" target="_blank" rel="noopener noreferrer" data-name="TikTok" data-node-id="1:169">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[15.038px] left-[calc(50%+0.33px)] top-[calc(50%-0.48px)] w-[13.033px]" data-name="Vector" data-node-id="1:170">
        <svg className="absolute block inset-0 size-full" fill="none" height="15.0376" preserveAspectRatio="none" viewBox="0 0 13.0333 15.0376" width="13.0333">
          <path d="M11.4102 3.21601C11.3087 3.16356 11.2099 3.10605 11.1142 3.04372C10.8358 2.85966 10.5805 2.64278 10.3539 2.39776C9.78686 1.74898 9.57509 1.0908 9.49708 0.629983H9.50022C9.43506 0.247482 9.462 0 9.46607 0H6.88348V9.98637C6.88348 10.1205 6.88348 10.253 6.87785 10.3839C6.87785 10.4002 6.87628 10.4152 6.87534 10.4328C6.87534 10.44 6.87534 10.4475 6.87377 10.455C6.87377 10.4569 6.87377 10.4588 6.87377 10.4607C6.84655 10.819 6.73169 11.1651 6.5393 11.4686C6.34691 11.7721 6.08288 12.0237 5.77044 12.2012C5.44481 12.3864 5.07652 12.4836 4.70188 12.4831C3.49862 12.4831 2.52341 11.502 2.52341 10.2902C2.52341 9.07852 3.49862 8.09736 4.70188 8.09736C4.92966 8.09715 5.15602 8.133 5.37259 8.20356L5.37572 5.57399C4.71829 5.48906 4.05038 5.54131 3.41415 5.72744C2.77792 5.91356 2.18716 6.22952 1.67915 6.65539C1.23402 7.04215 0.859794 7.50363 0.573316 8.01905C0.464299 8.20701 0.0529774 8.9623 0.00316773 10.1881C-0.0281591 10.8839 0.180791 11.6047 0.28041 11.9026V11.9089C0.343064 12.0843 0.585847 12.683 0.981505 13.1877C1.30055 13.5925 1.67749 13.9481 2.10019 14.2431V14.2368L2.10645 14.2431C3.35671 15.0926 4.74292 15.0369 4.74292 15.0369C4.98288 15.0272 5.78673 15.0369 6.6996 14.6043C7.71208 14.1247 8.28849 13.4101 8.28849 13.4101C8.65674 12.9831 8.94955 12.4965 9.15437 11.9712C9.38807 11.3569 9.46607 10.6201 9.46607 10.3256V5.02765C9.4974 5.04644 9.91467 5.32243 9.91467 5.32243C9.91467 5.32243 10.5158 5.70775 11.4538 5.95868C12.1267 6.13724 13.0333 6.17484 13.0333 6.17484V3.61105C12.7156 3.64551 12.0706 3.54526 11.4102 3.21601Z" fill="white" id="Vector" />
        </svg>
      </div>
    </a>
  );
}

function YouTubeDesktop() {
  return (
    <a aria-label="YouTube" className="block h-[11.587px] relative shrink-0 w-[17.721px]" href="https://www.youtube.com/figmadesign" target="_blank" rel="noopener noreferrer" data-name="YouTube" data-node-id="1:171">
      <svg className="absolute block inset-0 size-full" fill="none" height="11.587" preserveAspectRatio="none" viewBox="0 0 17.7213 11.587" width="17.7213">
        <g clipPath="url(#clip0_0_247)" id="YouTube">
          <path d="M17.0119 1.8873C16.8159 1.18867 16.2384 0.638671 15.5048 0.452181C14.1776 0.113281 8.84796 0.113281 8.84796 0.113281C8.84796 0.113281 3.51928 0.113281 2.19113 0.452181C1.45748 0.638671 0.880021 1.18867 0.684065 1.8873C0.328125 3.15202 0.328125 5.79317 0.328125 5.79317C0.328125 5.79317 0.328125 8.43432 0.684065 9.69904C0.880021 10.3977 1.45748 10.9477 2.19113 11.1342C3.51833 11.4731 8.84796 11.4731 8.84796 11.4731C8.84796 11.4731 14.1766 11.4731 15.5048 11.1342C16.2384 10.9477 16.8159 10.3977 17.0119 9.69904C17.3678 8.43432 17.3678 5.79317 17.3678 5.79317C17.3678 5.79317 17.3678 3.15202 17.0119 1.8873ZM6.95466 2.95323L12.6346 5.79317L6.95466 8.63312V2.95323Z" fill="white" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_0_247">
            <rect fill="white" height="11.587" width="17.7213" />
          </clipPath>
        </defs>
      </svg>
    </a>
  );
}

function SocialsDesktop() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[11.977px] items-center relative shrink-0" data-name="Socials" data-node-id="1:164">
      <FacebookDesktop />
      <InstagramDesktop />
      <TikTokDesktop />
      <YouTubeDesktop />
    </div>
  );
}

function CopyrightDesktop() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Copyright" data-node-id="1:173">
      <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-none relative shrink-0 text-[14px] text-white tracking-[-0.01em] whitespace-pre" data-node-id="1:174">{`© 2026  All Rights Reserved`}</p>
    </div>
  );
}

function FooterBottomDesktop() {
  return (
    <div className="content-stretch flex items-end justify-between py-[40px] relative shrink-0 w-full" data-name="Footer bottom" data-node-id="1:163">
      <SocialsDesktop />
      <CopyrightDesktop />
    </div>
  );
}

function FooterSectionDesktop() {
  return (
    <footer className="bg-[#1d231c] relative shrink-0 w-full" data-name="Footer section" data-node-id="1:150">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[241px] items-center pt-[40px] px-[40px] relative size-full">
          <FooterHeadDesktop />
          <FooterBottomDesktop />
        </div>
      </div>
    </footer>
  );
}

function DesktopDesktop() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-1_58" data-height="3119.83251953125" data-name="Desktop" data-node-id="1:58" data-width="1280">
      <NavigationContainerDesktop />
      <HeaderSectionDesktop />
      <GalleryTitleDesktop />
      <MainDesktop />
      <FooterSectionDesktop />
    </div>
  );
}

function Desktop() {
  const { width } = useActiveBreakpoint();
  if (width < 800) {
    return <MobileMobile />;
  }
  if (width < 1280) {
    return <TabletTablet />;
  }
  return <DesktopDesktop />;
}

export default Desktop;
