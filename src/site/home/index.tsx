import { MobileNavigation, SiteImage } from "../components";
import "./styles.css";
import { useActiveBreakpoint } from "./breakpoint";
const imgImageSection = "/assets/87e04e0e45dff6b9501ac1cdbe7970c44b17e371.png";
const imgProjectLink = "/assets/9ee08c1fcbd9c5b400d97d3b2844b3fe5018ce4a.png";
const imgProjectLink1 = "/assets/7ff5bdea71c226582036b2ba973bbbc48d043322.png";
const imgProjectLink2 = "/assets/745f58e51110b03c36ff5c94366d9ca65a047127.png";
const imgProjectLink3 = "/assets/5c16482e9610d05d0ba790097f8bd5b66ff88415.png";
const imgProjectLink4 = "/assets/87fc1ef0d094bb0b50492eb7248d1aaa32fb84b7.png";

function AMobile() {
  return (
    <div className="h-[20px] relative shrink-0 w-[24.557px]" data-name="A" data-node-id="I1:761;1:809">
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

function DMobile() {
  return (
    <div className="h-[20px] relative shrink-0 w-[20.689px]" data-name="D" data-node-id="I1:761;1:812">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20.6892 20" width="20.6892">
        <g clipPath="url(#clip0_0_235)" id="D">
          <path d="M17.5058 20V16.8167H20.6892V20H17.5058Z" fill="#1D231C" id="Vector" />
          <path d="M0 20V0H6.1975C9.2775 0 11.6433 0.873333 13.2958 2.62C14.9675 4.3475 15.8033 6.8175 15.8033 10.0283C15.8033 13.2208 14.9867 15.6808 13.3525 17.4083C11.7183 19.1358 9.39 20 6.36667 20H0ZM2.42333 17.6342H6.1975C8.545 17.6342 10.31 17.005 11.4933 15.7467C12.6767 14.47 13.2683 12.5633 13.2683 10.0283C13.2683 7.45583 12.6767 5.54 11.4933 4.28167C10.31 3.005 8.545 2.36583 6.1975 2.36583H2.42333V17.6342Z" fill="#1D231C" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_0_235">
            <rect fill="white" height="20" width="20.6892" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function PMobile() {
  return (
    <div className="h-[20px] relative shrink-0 w-[17.929px]" data-name="P" data-node-id="I1:761;1:815">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 17.9292 20" width="17.9292">
        <g clipPath="url(#clip0_0_268)" id="P">
          <path d="M14.7459 20V16.8167H17.9292V20H14.7459Z" fill="#1D231C" id="Vector" />
          <path d="M0 20V0H7.18333C9.41833 0 11.155 0.535 12.395 1.60583C13.6342 2.67667 14.2542 4.16 14.2542 6.05667C14.2542 7.33333 13.9725 8.44167 13.4092 9.38083C12.8458 10.3008 12.0383 11.005 10.9867 11.4933C9.935 11.9817 8.6675 12.2258 7.18333 12.2258H2.42333V20.0008L0 20ZM2.42333 9.85917H7.18333C8.68583 9.85917 9.8125 9.54 10.5642 8.90167C11.3333 8.26333 11.7183 7.315 11.7183 6.05667C11.7183 4.83583 11.3333 3.91583 10.5642 3.29583C9.8125 2.67583 8.68583 2.36667 7.18333 2.36667H2.42333V9.85917Z" fill="#1D231C" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_0_268">
            <rect fill="white" height="20" width="17.9292" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function LogoMobile() {
  return (
    <div role="img" aria-label="ADP company logo" className="content-stretch flex flex-[1_0_0] gap-[24px] items-center max-w-[800px] min-w-px relative" data-name="Logo" data-node-id="I1:761;1:808">
      <AMobile />
      <DMobile />
      <PMobile />
    </div>
  );
}

function NavigationContainerMobile() {
  return <MobileNavigation nodeId="1:761" offset><LogoMobile /></MobileNavigation>;
}

function TitleMobile() {
  return (
    <div className="relative shrink-0 w-full" data-name="Title" data-node-id="1:705">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pb-[16px] pt-[33px] px-[10px] relative size-full">
          <h1 className="[word-break:break-word] block font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[#1d231c] text-[14px] tracking-[-0.02em] whitespace-nowrap" data-node-id="1:706">
            Crafting Timeless Landscapes for Over 30 Years
          </h1>
        </div>
      </div>
    </div>
  );
}

function ProjectDetailsMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Project details" data-node-id="I1:709;1:797">
      <p className="relative shrink-0 w-full" data-node-id="I1:709;1:798">
        Patio design and outdoor lighting
      </p>
      <p className="relative shrink-0 w-full" data-node-id="I1:709;1:799">
        2025
      </p>
    </div>
  );
}

function ImageSectionMobile() {
  return (
    <div className="content-stretch flex flex-col h-[800px] items-start relative shrink-0 w-full" data-name="Image section" data-node-id="1:708">
      <SiteImage alt="concrete house in lush environment" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageSection} />
      <a className="hover:bg-[#4e6d0b] focus-visible:bg-[#4e6d0b] bg-[#1d231c] cursor-pointer h-[250px] relative shrink-0 w-[320px] max-w-full" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-name="Information container" data-node-id="1:709">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular',sans-serif] font-normal items-start justify-between leading-[1.3] p-[10px] relative size-full text-[14px] text-left text-white tracking-[-0.02em]">
          <p className="relative shrink-0 w-full" data-node-id="I1:709;1:796">
            Outdoor living redefined
          </p>
          <ProjectDetailsMobile />
        </div>
      </a>
    </div>
  );
}

function ImageBlockMobile1() {
  return (
    <div className="content-stretch flex flex-col h-[800px] items-start justify-end relative shrink-0 w-full" data-name="Image Block" data-node-id="1:707">
      <ImageSectionMobile />
    </div>
  );
}

function ImageBlockMobile() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Image block" data-node-id="1:704">
      <TitleMobile />
      <ImageBlockMobile1 />
    </div>
  );
}

function ImageSection1Mobile() {
  return (
    <figure className="content-stretch flex flex-col items-end pt-[144px] relative shrink-0 w-full" data-name="Image section 1" data-node-id="1:703">
      <ImageBlockMobile />
    </figure>
  );
}

function ProjectDetailsMobile1() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Project details" data-node-id="I1:713;1:797">
      <p className="relative shrink-0 w-full" data-node-id="I1:713;1:798">
        Garden design, planting, floral installations
      </p>
      <p className="relative shrink-0 w-full" data-node-id="I1:713;1:799">
        2025
      </p>
    </div>
  );
}

function ProjectLinkMobile() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 size-[375px]" data-name="Project Link" data-node-id="1:712">
      <SiteImage alt="brick road with flowers on the side" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgProjectLink} />
      <a className="hover:bg-[#4e6d0b] focus-visible:bg-[#4e6d0b] bg-[#1d231c] cursor-pointer h-[100px] relative shrink-0 w-full max-w-[375px]" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-name="Information container" data-node-id="1:713">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular',sans-serif] font-normal items-start justify-between leading-[1.3] p-[10px] relative size-full text-[14px] text-left text-white tracking-[-0.02em]">
          <p className="relative shrink-0 w-full" data-node-id="I1:713;1:796">
            Garden artistry in full bloom
          </p>
          <ProjectDetailsMobile1 />
        </div>
      </a>
    </div>
  );
}

function GalleryInformationMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start pr-[10px] relative shrink-0 w-full max-w-[375px]" data-name="Gallery Information" data-node-id="1:714">
      <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-[1.1] min-w-full relative shrink-0 text-[#273026] text-[16px] tracking-[-0.02em] w-[min-content]" data-node-id="1:715">
        For more than three decades, our dedicated team has cultivated a legacy of excellence in Raleigh and beyond. We bring seasoned expertise and meticulous craftsmanship to every project, transforming your vision into breathtaking landscapes that endure.
      </p>
      <a className="bg-[#273026] cursor-pointer relative shrink-0" href="/gallery" target="_self" data-name="Button" data-node-id="1:716">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center p-[10px] relative size-full">
            <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[14px] text-left text-white tracking-[-0.01em] whitespace-nowrap" data-node-id="I1:716;4001:485">
              View Gallery
            </p>
          </div>
        </div>
      </a>
    </div>
  );
}

function ProjectSectionMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0" data-name="Project Section" data-node-id="1:711">
      <ProjectLinkMobile />
      <GalleryInformationMobile />
    </div>
  );
}

function ImageSection2Mobile() {
  return (
    <div className="content-stretch flex items-center justify-end max-w-[1500px] py-[136px] relative shrink-0 w-full" data-name="Image section 2" data-node-id="1:710">
      <ProjectSectionMobile />
    </div>
  );
}

function ProjectDetailsMobile2() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Project details" data-node-id="I1:720;1:797">
      <p className="relative shrink-0 w-full" data-node-id="I1:720;1:798">
        Water feature design and installation
      </p>
      <p className="relative shrink-0 w-full" data-node-id="I1:720;1:799">
        2025
      </p>
    </div>
  );
}

function ProjectLinkMobile1() {
  return (
    <div className="content-stretch flex h-[662px] items-start overflow-clip relative shrink-0 w-full" data-name="Project link" data-node-id="1:719">
      <SiteImage
        alt="green garden with ponds and fountains
"
        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgProjectLink1}
      />
      <a className="hover:bg-[#4e6d0b] focus-visible:bg-[#4e6d0b] bg-[#1d231c] cursor-pointer h-[250px] relative shrink-0 w-[320px] max-w-full" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-name="Information container" data-node-id="1:720">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular',sans-serif] font-normal items-start justify-between leading-[1.3] p-[10px] relative size-full text-[16px] text-left text-white tracking-[-0.02em]">
          <p className="relative shrink-0 w-full" data-node-id="I1:720;1:796">
            A tranquil water feature
          </p>
          <ProjectDetailsMobile2 />
        </div>
      </a>
    </div>
  );
}

function ImageBlock1Mobile() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Image block 1" data-node-id="1:718">
      <ProjectLinkMobile1 />
    </div>
  );
}

function ProjectDetailsMobile3() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Project details" data-node-id="I1:725;1:797">
      <p className="relative shrink-0 w-full" data-node-id="I1:725;1:798">
        Formal garden design
      </p>
      <p className="relative shrink-0 w-full" data-node-id="I1:725;1:799">
        2025
      </p>
    </div>
  );
}

function ProjectLinkMobile2() {
  return (
    <div className="content-stretch flex h-[331px] items-start relative shrink-0 w-full" data-name="Project link" data-node-id="1:724">
      <SiteImage alt="pool in green garden" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgProjectLink2} />
      <div className="hover:bg-[#4e6d0b] focus-visible:bg-[#4e6d0b] bg-[#1d231c] h-[125px] relative shrink-0 w-[325px] max-w-full" data-name="Information container" data-node-id="1:725">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular',sans-serif] font-normal items-start justify-between leading-[1.3] p-[10px] relative size-full text-[14px] text-white tracking-[-0.02em]">
          <p className="relative shrink-0 w-full" data-node-id="I1:725;1:796">
            Structured garden elegance
          </p>
          <ProjectDetailsMobile3 />
        </div>
      </div>
    </div>
  );
}

function ProjectSectionMobile1() {
  return (
    <div className="content-stretch flex flex-col h-[331px] items-end relative shrink-0 w-[325px] max-w-full" data-name="Project section" data-node-id="1:723">
      <ProjectLinkMobile2 />
    </div>
  );
}

function ImageBlock2Mobile1() {
  return (
    <div className="content-stretch flex h-[662px] items-start justify-end max-w-[1500px] relative shrink-0 w-full" data-name="Image block 2" data-node-id="1:722">
      <ProjectSectionMobile1 />
    </div>
  );
}

function ImageBlock2Mobile() {
  return (
    <div className="content-stretch flex flex-col h-[331px] items-end relative shrink-0 w-full" data-name="Image block 2" data-node-id="1:721">
      <ImageBlock2Mobile1 />
    </div>
  );
}

function ImageSection3Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[136px] items-start max-w-[1500px] pb-[144px] relative shrink-0 w-full" data-name="Image section 3" data-node-id="1:717">
      <ImageBlock1Mobile />
      <ImageBlock2Mobile />
    </div>
  );
}

function ProjectDetailsMobile4() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Project details" data-node-id="I1:728;1:797">
      <p className="relative shrink-0 w-full" data-node-id="I1:728;1:798">
        Planting design
      </p>
      <p className="relative shrink-0 w-full" data-node-id="I1:728;1:799">
        2025
      </p>
    </div>
  );
}

function ProjectLinkMobile3() {
  return (
    <div className="content-stretch flex h-[375px] items-start overflow-clip relative shrink-0 w-full" data-name="Project link" data-node-id="1:727">
      <SiteImage alt="garden full of hedges and flowers" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgProjectLink3} />
      <a className="hover:bg-[#4e6d0b] focus-visible:bg-[#4e6d0b] bg-[#1d231c] cursor-pointer h-[100px] relative shrink-0 w-full max-w-[375px]" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-name="Information container" data-node-id="1:728">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular',sans-serif] font-normal items-start justify-between leading-[1.3] p-[10px] relative size-full text-[16px] text-left text-white tracking-[-0.02em]">
          <p className="relative shrink-0 w-full" data-node-id="I1:728;1:796">
            Lush, layered textures
          </p>
          <ProjectDetailsMobile4 />
        </div>
      </a>
    </div>
  );
}

function ImageSection4Mobile() {
  return (
    <div className="content-stretch flex flex-col items-end max-w-[1500px] pb-[100px] relative shrink-0 w-full" data-name="Image section 4" data-node-id="1:726">
      <ProjectLinkMobile3 />
    </div>
  );
}

function ProjectDetailsMobile5() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Project details" data-node-id="I1:732;1:797">
      <p className="relative shrink-0 w-full" data-node-id="I1:732;1:798">
        Planting design, plant selection
      </p>
      <p className="relative shrink-0 w-full" data-node-id="I1:732;1:799">
        2025
      </p>
    </div>
  );
}

function ProjectLinkMobile4() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[375px]" data-name="Project Link" data-node-id="1:731">
      <SiteImage alt="Concrete staircase" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgProjectLink4} />
      <div className="hover:bg-[#4e6d0b] focus-visible:bg-[#4e6d0b] bg-[#1d231c] h-[100px] relative shrink-0 w-full max-w-[375px]" data-name="Information container" data-node-id="1:732">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular',sans-serif] font-normal items-start justify-between leading-[1.3] p-[10px] relative size-full text-[14px] text-white tracking-[-0.02em]">
          <p className="relative shrink-0 w-full" data-node-id="I1:732;1:796">
            Stone and foliage harmony
          </p>
          <ProjectDetailsMobile5 />
        </div>
      </div>
    </div>
  );
}

function ProjectSectionMobile2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Project Section" data-node-id="1:730">
      <ProjectLinkMobile4 />
    </div>
  );
}

function ServicesInformationMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Services information" data-node-id="1:733">
      <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-[1.1] relative shrink-0 text-[16px] text-black tracking-[-0.02em] w-full max-w-[375px]" data-node-id="1:734">
        We offer a full range of services including design, installation, and maintenance. Explore our services page to see how we can transform your outdoor space.
      </p>
      <a className="group hover:bg-[#d2fd9c] focus-visible:bg-[#d2fd9c] bg-[#273026] cursor-pointer relative rounded-[2px] shrink-0" href="/services" target="_blank" rel="noopener noreferrer" data-name="Button" data-node-id="1:735">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[14px] py-[11px] relative size-full">
            <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-none relative shrink-0 text-[14px] text-left text-white group-hover:text-black group-focus-visible:text-black tracking-[-0.01em] whitespace-nowrap" data-node-id="I1:735;1:791">
              View our services
            </p>
          </div>
        </div>
      </a>
    </div>
  );
}

function ImageSection5Mobile() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[1500px] py-[112px] relative shrink-0 w-full" data-name="Image section 5" data-node-id="1:729">
      <ProjectSectionMobile2 />
      <ServicesInformationMobile />
    </div>
  );
}

function MainMobile() {
  return (
    <main className="content-stretch flex flex-col items-center relative shrink-0 w-full" tabIndex={-1} data-name="Main" data-node-id="1:702">
      <ImageSection1Mobile />
      <ImageSection2Mobile />
      <ImageSection3Mobile />
      <ImageSection4Mobile />
      <ImageSection5Mobile />
    </main>
  );
}

function FooterMainLinksMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start leading-[0] relative shrink-0 text-[0px] w-[297px]" data-name="Footer main links" data-node-id="1:740">
      <a className="block relative shrink-0" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-node-id="1:741">
        <p className="cursor-pointer leading-[1.3] text-[16px]">Company</p>
      </a>
      <a className="block cursor-pointer relative shrink-0" href="/services" target="_self" data-node-id="1:742">
        <p className="leading-[1.3] text-[16px]">Services</p>
      </a>
      <a className="block cursor-pointer relative shrink-0" href="/gallery" target="_self" data-node-id="1:743">
        <p className="leading-[1.3] text-[16px]">Gallery</p>
      </a>
    </div>
  );
}

function SecondRowMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0" data-name="Second row" data-node-id="1:746">
      <p className="leading-[1.3] relative shrink-0" data-node-id="1:747">
        hello@figma.com
      </p>
      <a className="block leading-[0] relative shrink-0" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-node-id="1:748">
        <p className="cursor-pointer leading-[1.3]">(646) 555-4561</p>
      </a>
    </div>
  );
}

function FooterContactInfoMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 text-[14px]" data-name="Footer contact info" data-node-id="1:744">
      <div className="leading-[0] relative shrink-0" data-node-id="1:745">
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
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular',sans-serif] font-normal gap-[58px] items-start relative shrink-0 text-white tracking-[-0.02em] whitespace-nowrap" data-name="Footer top items" data-node-id="1:739">
      <FooterMainLinksMobile />
      <FooterContactInfoMobile />
    </div>
  );
}

function FooterHeadMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[150px] items-start relative shrink-0 w-full" data-name="Footer head" data-node-id="1:737">
      <a aria-label="ADP company logo, goes to homepage" className="aspect-[332.6019592285156/27.61600112915039] block cursor-pointer relative shrink-0 w-full" href="/" target="_self" data-name="Logo" data-node-id="1:738">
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
    <a aria-label="Facebook" className="block h-[15.66px] relative shrink-0 w-[8.761px]" href="https://www.facebook.com/figmadesign/" target="_blank" rel="noopener noreferrer" data-name="Facebook" data-node-id="1:751">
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
    <a aria-label="Instagram" className="block relative shrink-0 size-[14.982px]" href="https://www.instagram.com/figma/" target="_blank" rel="noopener noreferrer" data-name="Instagram" data-node-id="1:753">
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
    <a aria-label="Watch us on TikTok" className="block overflow-clip relative shrink-0 size-[14.982px]" href="https://www.instagram.com/figma/" target="_blank" rel="noopener noreferrer" data-name="TikTok" data-node-id="1:755">
      <div className="absolute inset-[-2.16%_4.31%_1.79%_8.7%]" data-name="Vector" data-node-id="1:756">
        <svg className="absolute block inset-0 size-full" fill="none" height="15.0376" preserveAspectRatio="none" viewBox="0 0 13.0333 15.0376" width="13.0333">
          <path d="M11.4102 3.21601C11.3087 3.16356 11.2099 3.10605 11.1142 3.04372C10.8358 2.85966 10.5805 2.64278 10.3539 2.39776C9.78686 1.74898 9.57509 1.0908 9.49708 0.629983H9.50022C9.43506 0.247482 9.462 0 9.46607 0H6.88348V9.98637C6.88348 10.1205 6.88348 10.253 6.87785 10.3839C6.87785 10.4002 6.87628 10.4152 6.87534 10.4328C6.87534 10.44 6.87534 10.4475 6.87377 10.455C6.87377 10.4569 6.87377 10.4588 6.87377 10.4607C6.84655 10.819 6.73169 11.1651 6.5393 11.4686C6.34691 11.7721 6.08288 12.0237 5.77044 12.2012C5.44481 12.3864 5.07652 12.4836 4.70188 12.4831C3.49862 12.4831 2.52341 11.502 2.52341 10.2902C2.52341 9.07852 3.49862 8.09736 4.70188 8.09736C4.92966 8.09715 5.15602 8.133 5.37259 8.20356L5.37572 5.57399C4.71829 5.48906 4.05038 5.54131 3.41415 5.72744C2.77792 5.91356 2.18716 6.22952 1.67915 6.65539C1.23402 7.04215 0.859794 7.50363 0.573316 8.01905C0.464299 8.20701 0.0529774 8.9623 0.00316773 10.1881C-0.0281591 10.8839 0.180791 11.6047 0.28041 11.9026V11.9089C0.343064 12.0843 0.585847 12.683 0.981505 13.1877C1.30055 13.5925 1.67749 13.9481 2.10019 14.2431V14.2368L2.10645 14.2431C3.35671 15.0926 4.74292 15.0369 4.74292 15.0369C4.98288 15.0272 5.78673 15.0369 6.6996 14.6043C7.71208 14.1247 8.28849 13.4101 8.28849 13.4101C8.65674 12.9831 8.94955 12.4965 9.15437 11.9712C9.38807 11.3569 9.46607 10.6201 9.46607 10.3256V5.02765C9.4974 5.04644 9.91467 5.32243 9.91467 5.32243C9.91467 5.32243 10.5158 5.70775 11.4538 5.95868C12.1267 6.13724 13.0333 6.17484 13.0333 6.17484V3.61105C12.7156 3.64551 12.0706 3.54526 11.4102 3.21601Z" fill="white" id="Vector" />
        </svg>
      </div>
    </a>
  );
}

function YouTubeMobile() {
  return (
    <a aria-label="YouTube" className="block h-[11.587px] relative shrink-0 w-[17.721px]" href="https://www.youtube.com/figmadesign" target="_blank" rel="noopener noreferrer" data-name="YouTube" data-node-id="1:757">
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
    <div className="content-stretch cursor-pointer flex gap-[11.977px] items-center relative shrink-0" data-name="Socials" data-node-id="1:750">
      <FacebookMobile />
      <InstagramMobile />
      <TikTokMobile />
      <YouTubeMobile />
    </div>
  );
}

function CopyrightMobile() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Copyright" data-node-id="1:759">
      <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-none relative shrink-0 text-[14px] text-white tracking-[-0.01em] whitespace-nowrap" data-node-id="1:760">
        © 2025 All Rights Reserved
      </p>
    </div>
  );
}

function FooterBottomMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start py-[40px] relative shrink-0 w-full" data-name="Footer bottom" data-node-id="1:749">
      <SocialsMobile />
      <CopyrightMobile />
    </div>
  );
}

function FooterSectionMobile() {
  return (
    <footer className="bg-[#1d231c] relative shrink-0 w-full" data-name="Footer section" data-node-id="1:736">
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
    <div className="bg-white content-stretch flex flex-col items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-1_701" data-height="5034.47509765625" data-name="Mobile" data-node-id="1:701" data-width="375">
      <NavigationContainerMobile />
      <MainMobile />
      <FooterSectionMobile />
    </div>
  );
}

function ATablet() {
  return (
    <div className="h-[20px] relative shrink-0 w-[24.557px]" data-name="A" data-node-id="I1:700;1:867">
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

function DTablet() {
  return (
    <div className="h-[20px] relative shrink-0 w-[20.689px]" data-name="D" data-node-id="I1:700;1:870">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20.6892 20" width="20.6892">
        <g clipPath="url(#clip0_0_235)" id="D">
          <path d="M17.5058 20V16.8167H20.6892V20H17.5058Z" fill="#1D231C" id="Vector" />
          <path d="M0 20V0H6.1975C9.2775 0 11.6433 0.873333 13.2958 2.62C14.9675 4.3475 15.8033 6.8175 15.8033 10.0283C15.8033 13.2208 14.9867 15.6808 13.3525 17.4083C11.7183 19.1358 9.39 20 6.36667 20H0ZM2.42333 17.6342H6.1975C8.545 17.6342 10.31 17.005 11.4933 15.7467C12.6767 14.47 13.2683 12.5633 13.2683 10.0283C13.2683 7.45583 12.6767 5.54 11.4933 4.28167C10.31 3.005 8.545 2.36583 6.1975 2.36583H2.42333V17.6342Z" fill="#1D231C" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_0_235">
            <rect fill="white" height="20" width="20.6892" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function PTablet() {
  return (
    <div className="h-[20px] relative shrink-0 w-[17.929px]" data-name="P" data-node-id="I1:700;1:873">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 17.9292 20" width="17.9292">
        <g clipPath="url(#clip0_0_268)" id="P">
          <path d="M14.7459 20V16.8167H17.9292V20H14.7459Z" fill="#1D231C" id="Vector" />
          <path d="M0 20V0H7.18333C9.41833 0 11.155 0.535 12.395 1.60583C13.6342 2.67667 14.2542 4.16 14.2542 6.05667C14.2542 7.33333 13.9725 8.44167 13.4092 9.38083C12.8458 10.3008 12.0383 11.005 10.9867 11.4933C9.935 11.9817 8.6675 12.2258 7.18333 12.2258H2.42333V20.0008L0 20ZM2.42333 9.85917H7.18333C8.68583 9.85917 9.8125 9.54 10.5642 8.90167C11.3333 8.26333 11.7183 7.315 11.7183 6.05667C11.7183 4.83583 11.3333 3.91583 10.5642 3.29583C9.8125 2.67583 8.68583 2.36667 7.18333 2.36667H2.42333V9.85917Z" fill="#1D231C" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_0_268">
            <rect fill="white" height="20" width="17.9292" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function LogoTablet() {
  return (
    <a aria-label="ADP company logo" className="content-stretch cursor-pointer flex flex-[1_0_0] gap-[24px] items-center max-w-[800px] min-w-px relative" href="/" target="_self" data-name="Logo" data-node-id="I1:700;1:866">
      <ATablet />
      <DTablet />
      <PTablet />
    </a>
  );
}

function MobileNavBarTablet() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-name="Mobile nav bar" data-node-id="I1:700;1:865">
      <LogoTablet />
    </div>
  );
}

function Link1Tablet() {
  return (
    <a className="content-stretch flex items-center justify-end py-[8px] relative shrink-0 w-full" href="/gallery" target="_self" data-name="Link 1" data-node-id="I1:700;1:877">
      <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-[1.1] relative shrink-0 text-[18px] text-black text-right tracking-[-0.02em] whitespace-nowrap" data-node-id="I1:700;1:878">
        Gallery
      </p>
    </a>
  );
}

function Link2Tablet() {
  return (
    <a className="content-stretch flex items-center justify-end py-[8px] relative shrink-0 w-full" href="/services" target="_self" data-name="Link 2" data-node-id="I1:700;1:879">
      <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-[1.1] relative shrink-0 text-[24px] text-black text-right tracking-[-0.02em] whitespace-nowrap" data-node-id="I1:700;1:880">
        Services
      </p>
    </a>
  );
}

function Link3Tablet() {
  return (
    <a className="content-stretch flex items-center justify-end py-[8px] relative shrink-0 w-full" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-name="Link 3" data-node-id="I1:700;1:881">
      <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-[1.1] relative shrink-0 text-[18px] text-black text-right tracking-[-0.02em] whitespace-nowrap" data-node-id="I1:700;1:882">
        Get a Quote
      </p>
    </a>
  );
}

function MobileNavLinksTablet() {
  return (
    <div className="content-stretch cursor-pointer flex flex-col items-end relative shrink-0 w-[355px]" data-name="Mobile nav links" data-node-id="I1:700;1:876">
      <Link1Tablet />
      <Link2Tablet />
      <Link3Tablet />
    </div>
  );
}

function NavigationContainerTablet() {
  return (
    <header className="bg-white fixed left-[-33px] right-[33px] top-0 z-[9999]" data-name="Navigation container" data-node-id="1:700">
      <div className="content-stretch flex gap-[10px] items-start p-[16px] relative size-full">
        <MobileNavBarTablet />
        <MobileNavLinksTablet />
      </div>
    </header>
  );
}

function TitleTablet() {
  return (
    <div className="relative shrink-0 w-full" data-name="Title" data-node-id="1:644">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pb-[10px] pt-[33px] px-[10px] relative size-full">
          <h1 className="[word-break:break-word] block font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[#1d231c] text-[14px] tracking-[-0.02em] whitespace-nowrap" data-node-id="1:645">
            Crafting Timeless Landscapes for Over 30 Years
          </h1>
        </div>
      </div>
    </div>
  );
}

function ProjectDetailsTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Project details" data-node-id="I1:648;1:797">
      <p className="relative shrink-0 w-full" data-node-id="I1:648;1:798">
        Patio design and outdoor lighting
      </p>
      <p className="relative shrink-0 w-full" data-node-id="I1:648;1:799">
        2025
      </p>
    </div>
  );
}

function ImageSectionTablet() {
  return (
    <div className="content-stretch flex flex-col h-[800px] items-start relative shrink-0 w-full" data-name="Image section" data-node-id="1:647">
      <SiteImage alt="concrete house in lush environment" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageSection} />
      <a className="hover:bg-[#4e6d0b] focus-visible:bg-[#4e6d0b] bg-[#1d231c] cursor-pointer h-[250px] relative shrink-0 w-[320px] max-w-full" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-name="Information container" data-node-id="1:648">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular',sans-serif] font-normal items-start justify-between leading-[1.3] p-[10px] relative size-full text-[14px] text-left text-white tracking-[-0.02em]">
          <p className="relative shrink-0 w-full" data-node-id="I1:648;1:796">
            Outdoor living redefined
          </p>
          <ProjectDetailsTablet />
        </div>
      </a>
    </div>
  );
}

function ImageBlockTablet1() {
  return (
    <div className="content-stretch flex flex-col h-[800px] items-start justify-end relative shrink-0 w-full" data-name="Image Block" data-node-id="1:646">
      <ImageSectionTablet />
    </div>
  );
}

function ImageBlockTablet() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Image block" data-node-id="1:643">
      <TitleTablet />
      <ImageBlockTablet1 />
    </div>
  );
}

function ImageSection1Tablet() {
  return (
    <figure className="content-stretch flex flex-col items-end pt-[144px] relative shrink-0 w-full" data-name="Image section 1" data-node-id="1:642">
      <ImageBlockTablet />
    </figure>
  );
}

function ProjectDetailsTablet1() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Project details" data-node-id="I1:652;1:797">
      <p className="relative shrink-0 w-full" data-node-id="I1:652;1:798">
        Garden design, planting, floral installations
      </p>
      <p className="relative shrink-0 w-full" data-node-id="I1:652;1:799">
        2025
      </p>
    </div>
  );
}

function ProjectLinkTablet() {
  return (
    <div className="content-stretch flex flex-col h-[409px] items-start relative shrink-0 w-[400px]" data-name="Project Link" data-node-id="1:651">
      <SiteImage alt="brick road with flowers on the side" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgProjectLink} />
      <a className="hover:bg-[#4e6d0b] focus-visible:bg-[#4e6d0b] bg-[#1d231c] cursor-pointer h-[192px] relative shrink-0 w-[218px]" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-name="Information container" data-node-id="1:652">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular',sans-serif] font-normal items-start justify-between leading-[1.3] p-[10px] relative size-full text-[14px] text-left text-white tracking-[-0.02em]">
          <p className="relative shrink-0 w-full" data-node-id="I1:652;1:796">
            Garden artistry in full bloom
          </p>
          <ProjectDetailsTablet1 />
        </div>
      </a>
    </div>
  );
}

function GalleryInformationTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start pr-[20px] relative shrink-0 w-[400px]" data-name="Gallery Information" data-node-id="1:653">
      <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-[1.1] min-w-full relative shrink-0 text-[#273026] text-[18px] tracking-[-0.02em] w-[min-content]" data-node-id="1:654">
        For more than three decades, our dedicated team has cultivated a legacy of excellence in Raleigh and beyond. We bring seasoned expertise and meticulous craftsmanship to every project, transforming your vision into breathtaking landscapes that endure.
      </p>
      <a className="bg-[#273026] cursor-pointer relative shrink-0" href="/gallery" target="_self" data-name="Button" data-node-id="1:655">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center p-[10px] relative size-full">
            <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[14px] text-left text-white tracking-[-0.01em] whitespace-nowrap" data-node-id="I1:655;4001:485">
              View Gallery
            </p>
          </div>
        </div>
      </a>
    </div>
  );
}

function ProjectSectionTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0" data-name="Project Section" data-node-id="1:650">
      <ProjectLinkTablet />
      <GalleryInformationTablet />
    </div>
  );
}

function ImageSection2Tablet() {
  return (
    <div className="content-stretch flex items-center justify-center max-w-[1500px] pb-[100px] pt-[136px] relative shrink-0 w-full" data-name="Image section 2" data-node-id="1:649">
      <ProjectSectionTablet />
    </div>
  );
}

function ProjectDetailsTablet2() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Project details" data-node-id="I1:659;1:797">
      <p className="relative shrink-0 w-full" data-node-id="I1:659;1:798">
        Water feature design and installation
      </p>
      <p className="relative shrink-0 w-full" data-node-id="I1:659;1:799">
        2025
      </p>
    </div>
  );
}

function ProjectLinkTablet1() {
  return (
    <div className="content-stretch flex h-[662px] items-start overflow-clip relative shrink-0 w-full" data-name="Project link" data-node-id="1:658">
      <SiteImage
        alt="green garden with ponds and fountains
"
        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgProjectLink1}
      />
      <a className="hover:bg-[#4e6d0b] focus-visible:bg-[#4e6d0b] bg-[#1d231c] cursor-pointer h-[250px] relative shrink-0 w-[320px] max-w-full" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-name="Information container" data-node-id="1:659">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular',sans-serif] font-normal items-start justify-between leading-[1.3] p-[10px] relative size-full text-[16px] text-left text-white tracking-[-0.02em]">
          <p className="relative shrink-0 w-full" data-node-id="I1:659;1:796">
            A tranquil water feature
          </p>
          <ProjectDetailsTablet2 />
        </div>
      </a>
    </div>
  );
}

function ImageBlock1Tablet() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start max-w-[500px] min-w-px relative" data-name="Image block 1" data-node-id="1:657">
      <ProjectLinkTablet1 />
    </div>
  );
}

function ProjectDetailsTablet3() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Project details" data-node-id="I1:664;1:797">
      <p className="relative shrink-0 w-full" data-node-id="I1:664;1:798">
        Formal garden design
      </p>
      <p className="relative shrink-0 w-full" data-node-id="I1:664;1:799">
        2025
      </p>
    </div>
  );
}

function ProjectLinkTablet2() {
  return (
    <div className="content-stretch flex h-[331px] items-start relative shrink-0 w-[325px] max-w-full" data-name="Project link" data-node-id="1:663">
      <SiteImage alt="pool in green garden" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgProjectLink2} />
      <div className="hover:bg-[#4e6d0b] focus-visible:bg-[#4e6d0b] bg-[#1d231c] h-[125px] relative shrink-0 w-[325px] max-w-full" data-name="Information container" data-node-id="1:664">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular',sans-serif] font-normal items-start justify-between leading-[1.3] p-[10px] relative size-full text-[14px] text-white tracking-[-0.02em]">
          <p className="relative shrink-0 w-full" data-node-id="I1:664;1:796">
            Structured garden elegance
          </p>
          <ProjectDetailsTablet3 />
        </div>
      </div>
    </div>
  );
}

function ProjectSectionTablet1() {
  return (
    <div className="content-stretch flex flex-col h-[331px] items-end relative shrink-0 w-[325px] max-w-full" data-name="Project section" data-node-id="1:662">
      <ProjectLinkTablet2 />
    </div>
  );
}

function ImageBlock2Tablet1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start justify-end max-w-[1500px] min-h-px relative w-full" data-name="Image block 2" data-node-id="1:661">
      <ProjectSectionTablet1 />
    </div>
  );
}

function ImageBlock2Tablet() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[662px] items-end min-w-px relative" data-name="Image block 2" data-node-id="1:660">
      <ImageBlock2Tablet1 />
    </div>
  );
}

function ImageSection3Tablet() {
  return (
    <div className="content-stretch flex items-start max-w-[1500px] pb-[144px] relative shrink-0 w-full" data-name="Image section 3" data-node-id="1:656">
      <ImageBlock1Tablet />
      <ImageBlock2Tablet />
    </div>
  );
}

function ProjectDetailsTablet4() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Project details" data-node-id="I1:667;1:797">
      <p className="relative shrink-0 w-full" data-node-id="I1:667;1:798">
        Planting design
      </p>
      <p className="relative shrink-0 w-full" data-node-id="I1:667;1:799">
        2025
      </p>
    </div>
  );
}

function ProjectLinkTablet3() {
  return (
    <div className="content-stretch flex h-[409px] items-start overflow-clip relative shrink-0 w-full" data-name="Project link" data-node-id="1:666">
      <SiteImage alt="garden full of hedges and flowers" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgProjectLink3} />
      <a className="hover:bg-[#4e6d0b] focus-visible:bg-[#4e6d0b] bg-[#1d231c] cursor-pointer h-[192px] relative shrink-0 w-[218px]" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-name="Information container" data-node-id="1:667">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular',sans-serif] font-normal items-start justify-between leading-[1.3] p-[10px] relative size-full text-[14px] text-left text-white tracking-[-0.02em]">
          <p className="relative shrink-0 w-full" data-node-id="I1:667;1:796">
            Lush, layered textures
          </p>
          <ProjectDetailsTablet4 />
        </div>
      </a>
    </div>
  );
}

function ImageSection4Tablet() {
  return (
    <div className="content-stretch flex flex-col items-end max-w-[1500px] relative shrink-0 w-full" data-name="Image section 4" data-node-id="1:665">
      <ProjectLinkTablet3 />
    </div>
  );
}

function ProjectDetailsTablet5() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Project details" data-node-id="I1:671;1:797">
      <p className="relative shrink-0 w-full" data-node-id="I1:671;1:798">
        Planting design, plant selection
      </p>
      <p className="relative shrink-0 w-full" data-node-id="I1:671;1:799">
        2025
      </p>
    </div>
  );
}

function ProjectLinkTablet4() {
  return (
    <div className="content-stretch flex h-[409px] items-start relative shrink-0 w-[400px]" data-name="Project Link" data-node-id="1:670">
      <SiteImage alt="Concrete staircase" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgProjectLink4} />
      <div className="hover:bg-[#4e6d0b] focus-visible:bg-[#4e6d0b] bg-[#1d231c] h-[192px] relative shrink-0 w-[218px]" data-name="Information container" data-node-id="1:671">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular',sans-serif] font-normal items-start justify-between leading-[1.3] p-[10px] relative size-full text-[14px] text-white tracking-[-0.02em]">
          <p className="relative shrink-0 w-full" data-node-id="I1:671;1:796">
            Stone and foliage harmony
          </p>
          <ProjectDetailsTablet5 />
        </div>
      </div>
    </div>
  );
}

function ProjectSectionTablet2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Project Section" data-node-id="1:669">
      <ProjectLinkTablet4 />
    </div>
  );
}

function ServicesInformationTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Services information" data-node-id="1:672">
      <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-[1.1] max-w-[550px] relative shrink-0 text-[18px] text-black tracking-[-0.02em] w-[550px]" data-node-id="1:673">
        We offer a full range of services including design, installation, and maintenance. Explore our services page to see how we can transform your outdoor space.
      </p>
      <a className="group hover:bg-[#d2fd9c] focus-visible:bg-[#d2fd9c] bg-[#273026] cursor-pointer relative rounded-[2px] shrink-0" href="/services" target="_blank" rel="noopener noreferrer" data-name="Button" data-node-id="1:674">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[14px] py-[11px] relative size-full">
            <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-none relative shrink-0 text-[14px] text-left text-white group-hover:text-black group-focus-visible:text-black tracking-[-0.01em] whitespace-nowrap" data-node-id="I1:674;1:791">
              View our services
            </p>
          </div>
        </div>
      </a>
    </div>
  );
}

function ImageSection5Tablet() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[1500px] py-[112px] relative shrink-0 w-full" data-name="Image section 5" data-node-id="1:668">
      <ProjectSectionTablet2 />
      <ServicesInformationTablet />
    </div>
  );
}

function MainTablet() {
  return (
    <main className="content-stretch flex flex-col items-center relative shrink-0 w-full" tabIndex={-1} data-name="Main" data-node-id="1:641">
      <ImageSection1Tablet />
      <ImageSection2Tablet />
      <ImageSection3Tablet />
      <ImageSection4Tablet />
      <ImageSection5Tablet />
    </main>
  );
}

function FooterMainLinksTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start leading-[0] relative shrink-0 text-[0px] w-[297px]" data-name="Footer main links" data-node-id="1:679">
      <a className="block relative shrink-0" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-node-id="1:680">
        <p className="cursor-pointer leading-[1.3] text-[16px]">Company</p>
      </a>
      <a className="block cursor-pointer relative shrink-0" href="/services" target="_self" data-node-id="1:681">
        <p className="leading-[1.3] text-[16px]">Services</p>
      </a>
      <a className="block cursor-pointer relative shrink-0" href="/gallery" target="_self" data-node-id="1:682">
        <p className="leading-[1.3] text-[16px]">Gallery</p>
      </a>
    </div>
  );
}

function SecondRowTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0" data-name="Second row" data-node-id="1:685">
      <p className="leading-[1.3] relative shrink-0" data-node-id="1:686">
        hello@figma.com
      </p>
      <a className="block leading-[0] relative shrink-0" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-node-id="1:687">
        <p className="cursor-pointer leading-[1.3]">(646) 555-4561</p>
      </a>
    </div>
  );
}

function FooterContactInfoTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 text-[14px]" data-name="Footer contact info" data-node-id="1:683">
      <div className="leading-[0] relative shrink-0" data-node-id="1:684">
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
    <div className="[word-break:break-word] content-stretch flex font-['Geist:Regular',sans-serif] font-normal items-start justify-between relative shrink-0 text-white tracking-[-0.02em] w-full whitespace-nowrap" data-name="Footer top items" data-node-id="1:678">
      <FooterMainLinksTablet />
      <FooterContactInfoTablet />
    </div>
  );
}

function FooterHeadTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[150px] items-start relative shrink-0 w-full" data-name="Footer head" data-node-id="1:676">
      <a aria-label="ADP company logo, goes to homepage" className="block cursor-pointer h-[27.616px] relative shrink-0 w-[332.602px]" href="/" target="_self" data-name="Logo" data-node-id="1:677">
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
    <a aria-label="Facebook" className="block h-[15.66px] relative shrink-0 w-[8.761px]" href="https://www.facebook.com/figmadesign/" target="_blank" rel="noopener noreferrer" data-name="Facebook" data-node-id="1:690">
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
    <a aria-label="Instagram" className="block relative shrink-0 size-[14.982px]" href="https://www.instagram.com/figma/" target="_blank" rel="noopener noreferrer" data-name="Instagram" data-node-id="1:692">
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
    <a aria-label="Watch us on TikTok" className="block overflow-clip relative shrink-0 size-[14.982px]" href="https://www.instagram.com/figma/" target="_blank" rel="noopener noreferrer" data-name="TikTok" data-node-id="1:694">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[15.038px] left-[calc(50%+0.33px)] top-[calc(50%-0.1px)] w-[13.033px]" data-name="Vector" data-node-id="1:695">
        <svg className="absolute block inset-0 size-full" fill="none" height="15.0376" preserveAspectRatio="none" viewBox="0 0 13.0333 15.0376" width="13.0333">
          <path d="M11.4102 3.21601C11.3087 3.16356 11.2099 3.10605 11.1142 3.04372C10.8358 2.85966 10.5805 2.64278 10.3539 2.39776C9.78686 1.74898 9.57509 1.0908 9.49708 0.629983H9.50022C9.43506 0.247482 9.462 0 9.46607 0H6.88348V9.98637C6.88348 10.1205 6.88348 10.253 6.87785 10.3839C6.87785 10.4002 6.87628 10.4152 6.87534 10.4328C6.87534 10.44 6.87534 10.4475 6.87377 10.455C6.87377 10.4569 6.87377 10.4588 6.87377 10.4607C6.84655 10.819 6.73169 11.1651 6.5393 11.4686C6.34691 11.7721 6.08288 12.0237 5.77044 12.2012C5.44481 12.3864 5.07652 12.4836 4.70188 12.4831C3.49862 12.4831 2.52341 11.502 2.52341 10.2902C2.52341 9.07852 3.49862 8.09736 4.70188 8.09736C4.92966 8.09715 5.15602 8.133 5.37259 8.20356L5.37572 5.57399C4.71829 5.48906 4.05038 5.54131 3.41415 5.72744C2.77792 5.91356 2.18716 6.22952 1.67915 6.65539C1.23402 7.04215 0.859794 7.50363 0.573316 8.01905C0.464299 8.20701 0.0529774 8.9623 0.00316773 10.1881C-0.0281591 10.8839 0.180791 11.6047 0.28041 11.9026V11.9089C0.343064 12.0843 0.585847 12.683 0.981505 13.1877C1.30055 13.5925 1.67749 13.9481 2.10019 14.2431V14.2368L2.10645 14.2431C3.35671 15.0926 4.74292 15.0369 4.74292 15.0369C4.98288 15.0272 5.78673 15.0369 6.6996 14.6043C7.71208 14.1247 8.28849 13.4101 8.28849 13.4101C8.65674 12.9831 8.94955 12.4965 9.15437 11.9712C9.38807 11.3569 9.46607 10.6201 9.46607 10.3256V5.02765C9.4974 5.04644 9.91467 5.32243 9.91467 5.32243C9.91467 5.32243 10.5158 5.70775 11.4538 5.95868C12.1267 6.13724 13.0333 6.17484 13.0333 6.17484V3.61105C12.7156 3.64551 12.0706 3.54526 11.4102 3.21601Z" fill="white" id="Vector" />
        </svg>
      </div>
    </a>
  );
}

function YouTubeTablet() {
  return (
    <a aria-label="YouTube" className="block h-[11.587px] relative shrink-0 w-[17.721px]" href="https://www.youtube.com/figmadesign" target="_blank" rel="noopener noreferrer" data-name="YouTube" data-node-id="1:696">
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
    <div className="content-stretch cursor-pointer flex gap-[11.977px] items-center relative shrink-0" data-name="Socials" data-node-id="1:689">
      <FacebookTablet />
      <InstagramTablet />
      <TikTokTablet />
      <YouTubeTablet />
    </div>
  );
}

function CopyrightTablet() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Copyright" data-node-id="1:698">
      <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-none relative shrink-0 text-[14px] text-white tracking-[-0.01em] whitespace-nowrap" data-node-id="1:699">
        © 2025 All Rights Reserved
      </p>
    </div>
  );
}

function FooterBottomTablet() {
  return (
    <div className="content-stretch flex items-end justify-between py-[40px] relative shrink-0 w-full" data-name="Footer bottom" data-node-id="1:688">
      <SocialsTablet />
      <CopyrightTablet />
    </div>
  );
}

function FooterSectionTablet() {
  return (
    <footer className="bg-[#1d231c] relative shrink-0 w-full" data-name="Footer section" data-node-id="1:675">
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
    <div className="bg-white content-stretch flex flex-col items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-1_640" data-height="4488.2763671875" data-name="Tablet" data-node-id="1:640" data-width="800">
      <NavigationContainerTablet />
      <MainTablet />
      <FooterSectionTablet />
    </div>
  );
}

function ADesktop() {
  return (
    <div className="h-[20px] relative shrink-0 w-[24.557px]" data-name="A" data-node-id="I1:639;1:848">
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

function DDesktop() {
  return (
    <div className="h-[20px] relative shrink-0 w-[20.689px]" data-name="D" data-node-id="I1:639;1:851">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20.6892 20" width="20.6892">
        <g clipPath="url(#clip0_0_235)" id="D">
          <path d="M17.5058 20V16.8167H20.6892V20H17.5058Z" fill="#1D231C" id="Vector" />
          <path d="M0 20V0H6.1975C9.2775 0 11.6433 0.873333 13.2958 2.62C14.9675 4.3475 15.8033 6.8175 15.8033 10.0283C15.8033 13.2208 14.9867 15.6808 13.3525 17.4083C11.7183 19.1358 9.39 20 6.36667 20H0ZM2.42333 17.6342H6.1975C8.545 17.6342 10.31 17.005 11.4933 15.7467C12.6767 14.47 13.2683 12.5633 13.2683 10.0283C13.2683 7.45583 12.6767 5.54 11.4933 4.28167C10.31 3.005 8.545 2.36583 6.1975 2.36583H2.42333V17.6342Z" fill="#1D231C" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_0_235">
            <rect fill="white" height="20" width="20.6892" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function PDesktop() {
  return (
    <div className="h-[20px] relative shrink-0 w-[17.929px]" data-name="P" data-node-id="I1:639;1:854">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 17.9292 20" width="17.9292">
        <g clipPath="url(#clip0_0_268)" id="P">
          <path d="M14.7459 20V16.8167H17.9292V20H14.7459Z" fill="#1D231C" id="Vector" />
          <path d="M0 20V0H7.18333C9.41833 0 11.155 0.535 12.395 1.60583C13.6342 2.67667 14.2542 4.16 14.2542 6.05667C14.2542 7.33333 13.9725 8.44167 13.4092 9.38083C12.8458 10.3008 12.0383 11.005 10.9867 11.4933C9.935 11.9817 8.6675 12.2258 7.18333 12.2258H2.42333V20.0008L0 20ZM2.42333 9.85917H7.18333C8.68583 9.85917 9.8125 9.54 10.5642 8.90167C11.3333 8.26333 11.7183 7.315 11.7183 6.05667C11.7183 4.83583 11.3333 3.91583 10.5642 3.29583C9.8125 2.67583 8.68583 2.36667 7.18333 2.36667H2.42333V9.85917Z" fill="#1D231C" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_0_268">
            <rect fill="white" height="20" width="17.9292" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function LogoDesktop() {
  return (
    <a aria-label="ADP company logo, goes to homepage" className="content-stretch cursor-pointer flex flex-[1_0_0] gap-[24px] items-center max-w-[800px] min-w-px relative" href="/" target="_self" data-name="Logo" data-node-id="I1:639;1:847">
      <ADesktop />
      <DDesktop />
      <PDesktop />
    </a>
  );
}

function MobileNavBarDesktop() {
  return (
    <section className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-name="Mobile nav bar" data-node-id="I1:639;1:846">
      <LogoDesktop />
    </section>
  );
}

function Link1Desktop() {
  return (
    <a className="content-stretch flex items-center justify-end py-[8px] relative shrink-0 w-full" href="/gallery" target="_self" data-name="Link 1" data-node-id="I1:639;1:858">
      <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-[1.1] relative shrink-0 text-[24px] text-black text-right tracking-[-0.02em] whitespace-nowrap" data-node-id="I1:639;1:859">
        Gallery
      </p>
    </a>
  );
}

function Link2Desktop() {
  return (
    <a className="content-stretch flex items-center justify-end py-[8px] relative shrink-0 w-full" href="/services" target="_self" data-name="Link 2" data-node-id="I1:639;1:860">
      <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-[1.1] relative shrink-0 text-[24px] text-black text-right tracking-[-0.02em] whitespace-nowrap" data-node-id="I1:639;1:861">
        Services
      </p>
    </a>
  );
}

function Link3Desktop() {
  return (
    <a className="content-stretch flex items-center justify-end py-[8px] relative shrink-0 w-full" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-name="Link 3" data-node-id="I1:639;1:862">
      <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-[1.1] relative shrink-0 text-[24px] text-black text-right tracking-[-0.02em] whitespace-nowrap" data-node-id="I1:639;1:863">
        Get a Quote
      </p>
    </a>
  );
}

function MobileNavLinksDesktop() {
  return (
    <nav className="content-stretch cursor-pointer flex flex-col items-end relative shrink-0 w-[355px]" data-name="Mobile nav links" data-node-id="I1:639;1:857">
      <Link1Desktop />
      <Link2Desktop />
      <Link3Desktop />
    </nav>
  );
}

function NavigationContainerDesktop() {
  return (
    <header className="bg-white fixed left-0 right-0 top-0 z-[9999]" data-name="Navigation container" data-node-id="1:639">
      <div className="content-stretch flex gap-[16px] items-start p-[16px] relative size-full">
        <MobileNavBarDesktop />
        <MobileNavLinksDesktop />
      </div>
    </header>
  );
}

function TitleDesktop() {
  return (
    <div className="relative shrink-0 w-full" data-name="Title" data-node-id="1:583">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pb-[10px] pt-[33px] px-[10px] relative size-full">
          <h1 className="[word-break:break-word] block font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[#1d231c] text-[16px] tracking-[-0.02em] whitespace-nowrap" data-node-id="1:584">
            Crafting Timeless Landscapes for Over 30 Years
          </h1>
        </div>
      </div>
    </div>
  );
}

function ProjectDetailsDesktop() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Project details" data-node-id="I1:587;1:797">
      <p className="relative shrink-0 w-full" data-node-id="I1:587;1:798">
        Patio design and outdoor lighting
      </p>
      <p className="relative shrink-0 w-full" data-node-id="I1:587;1:799">
        2025
      </p>
    </div>
  );
}

function ImageSectionDesktop() {
  return (
    <div className="content-stretch flex flex-col h-[800px] items-start justify-end relative shrink-0 w-full" data-name="Image section" data-node-id="1:586">
      <SiteImage alt="concrete house in lush environment" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageSection} />
      <a className="hover:bg-[#4e6d0b] focus-visible:bg-[#4e6d0b] bg-[#1d231c] cursor-pointer h-[250px] relative shrink-0 w-[320px] max-w-full" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-name="Information container" data-node-id="1:587">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular',sans-serif] font-normal items-start justify-between leading-[1.3] p-[10px] relative size-full text-[14px] text-left text-white tracking-[-0.02em]">
          <p className="relative shrink-0 w-full" data-node-id="I1:587;1:796">
            Outdoor living redefined
          </p>
          <ProjectDetailsDesktop />
        </div>
      </a>
    </div>
  );
}

function ImageBlockDesktop1() {
  return (
    <div className="content-stretch flex flex-col h-[800px] items-start justify-end relative shrink-0 w-full" data-name="Image Block" data-node-id="1:585">
      <ImageSectionDesktop />
    </div>
  );
}

function ImageBlockDesktop() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Image block" data-node-id="1:582">
      <TitleDesktop />
      <ImageBlockDesktop1 />
    </div>
  );
}

function ImageSection1Desktop() {
  return (
    <figure className="content-stretch flex flex-col items-end pt-[144px] relative shrink-0 w-full" data-name="Image section 1" data-node-id="1:581">
      <ImageBlockDesktop />
    </figure>
  );
}

function ProjectDetailsDesktop1() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Project details" data-node-id="I1:591;1:797">
      <p className="relative shrink-0 w-full" data-node-id="I1:591;1:798">
        Garden design, planting, floral installations
      </p>
      <p className="relative shrink-0 w-full" data-node-id="I1:591;1:799">
        2025
      </p>
    </div>
  );
}

function ProjectLinkDesktop() {
  return (
    <div className="content-stretch flex flex-col h-[662px] items-start relative shrink-0 w-[640px]" data-name="Project Link" data-node-id="1:590">
      <SiteImage alt="brick road with flowers on the side" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgProjectLink} />
      <a className="hover:bg-[#4e6d0b] focus-visible:bg-[#4e6d0b] bg-[#1d231c] cursor-pointer h-[250px] relative shrink-0 w-[320px] max-w-full" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-name="Information container" data-node-id="1:591">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular',sans-serif] font-normal items-start justify-between leading-[1.3] p-[10px] relative size-full text-[14px] text-left text-white tracking-[-0.02em]">
          <p className="relative shrink-0 w-full" data-node-id="I1:591;1:796">
            Garden artistry in full bloom
          </p>
          <ProjectDetailsDesktop1 />
        </div>
      </a>
    </div>
  );
}

function GalleryInformationDesktop() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start pr-[10px] relative shrink-0 w-[636px]" data-name="Gallery Information" data-node-id="1:592">
      <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-[1.1] min-w-full relative shrink-0 text-[#273026] text-[24px] tracking-[-0.02em] w-[min-content]" data-node-id="1:593">
        For more than three decades, our dedicated team has cultivated a legacy of excellence in Raleigh and beyond. We bring seasoned expertise and meticulous craftsmanship to every project, transforming your vision into breathtaking landscapes that endure.
      </p>
      <a className="bg-[#273026] cursor-pointer relative shrink-0" href="/gallery" target="_self" data-name="Button" data-node-id="1:594">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center p-[10px] relative size-full">
            <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-[1.3] relative shrink-0 text-[14px] text-left text-white tracking-[-0.01em] whitespace-nowrap" data-node-id="I1:594;4001:485">
              View Gallery
            </p>
          </div>
        </div>
      </a>
    </div>
  );
}

function ProjectSectionDesktop() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0" data-name="Project Section" data-node-id="1:589">
      <ProjectLinkDesktop />
      <GalleryInformationDesktop />
    </div>
  );
}

function ImageSection2Desktop() {
  return (
    <div className="content-stretch flex items-center justify-center max-w-[1500px] py-[136px] relative shrink-0 w-full" data-name="Image section 2" data-node-id="1:588">
      <ProjectSectionDesktop />
    </div>
  );
}

function ProjectDetailsDesktop2() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Project details" data-node-id="I1:598;1:797">
      <p className="relative shrink-0 w-full" data-node-id="I1:598;1:798">
        Water feature design and installation
      </p>
      <p className="relative shrink-0 w-full" data-node-id="I1:598;1:799">
        2025
      </p>
    </div>
  );
}

function ProjectLinkDesktop1() {
  return (
    <div className="content-stretch flex h-[662px] items-start overflow-clip relative shrink-0 w-full" data-name="Project link" data-node-id="1:597">
      <SiteImage
        alt="green garden with ponds and fountains
"
        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgProjectLink1}
      />
      <a className="hover:bg-[#4e6d0b] focus-visible:bg-[#4e6d0b] bg-[#1d231c] cursor-pointer h-[250px] relative shrink-0 w-[320px] max-w-full" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-name="Information container" data-node-id="1:598">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular',sans-serif] font-normal items-start justify-between leading-[1.3] p-[10px] relative size-full text-[16px] text-left text-white tracking-[-0.02em]">
          <p className="relative shrink-0 w-full" data-node-id="I1:598;1:796">
            A tranquil water feature
          </p>
          <ProjectDetailsDesktop2 />
        </div>
      </a>
    </div>
  );
}

function ImageBlock1Desktop() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Image block 1" data-node-id="1:596">
      <ProjectLinkDesktop1 />
    </div>
  );
}

function ProjectDetailsDesktop3() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Project details" data-node-id="I1:603;1:797">
      <p className="relative shrink-0 w-full" data-node-id="I1:603;1:798">
        Formal garden design
      </p>
      <p className="relative shrink-0 w-full" data-node-id="I1:603;1:799">
        2025
      </p>
    </div>
  );
}

function ProjectLinkDesktop2() {
  return (
    <div className="content-stretch flex h-[331px] items-start relative shrink-0 w-full" data-name="Project link" data-node-id="1:602">
      <SiteImage alt="pool in green garden" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgProjectLink2} />
      <div className="hover:bg-[#4e6d0b] focus-visible:bg-[#4e6d0b] bg-[#1d231c] h-[125px] relative shrink-0 w-[325px] max-w-full" data-name="Information container" data-node-id="1:603">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular',sans-serif] font-normal items-start justify-between leading-[1.3] p-[10px] relative size-full text-[14px] text-white tracking-[-0.02em]">
          <p className="relative shrink-0 w-full" data-node-id="I1:603;1:796">
            Structured garden elegance
          </p>
          <ProjectDetailsDesktop3 />
        </div>
      </div>
    </div>
  );
}

function ProjectSectionDesktop1() {
  return (
    <div className="content-stretch flex flex-col h-[331px] items-end relative shrink-0 w-[325px] max-w-full" data-name="Project section" data-node-id="1:601">
      <ProjectLinkDesktop2 />
    </div>
  );
}

function ImageBlock2Desktop1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start justify-end max-w-[1500px] min-h-px relative w-full" data-name="Image block 2" data-node-id="1:600">
      <ProjectSectionDesktop1 />
    </div>
  );
}

function ImageBlock2Desktop() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[662px] items-end min-w-px relative" data-name="Image block 2" data-node-id="1:599">
      <ImageBlock2Desktop1 />
    </div>
  );
}

function ImageSection3Desktop() {
  return (
    <div className="content-stretch flex items-start max-w-[1500px] pb-[144px] relative shrink-0 w-full" data-name="Image section 3" data-node-id="1:595">
      <ImageBlock1Desktop />
      <ImageBlock2Desktop />
    </div>
  );
}

function ProjectDetailsDesktop4() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Project details" data-node-id="I1:606;1:797">
      <p className="relative shrink-0 w-full" data-node-id="I1:606;1:798">
        Planting design
      </p>
      <p className="relative shrink-0 w-full" data-node-id="I1:606;1:799">
        2025
      </p>
    </div>
  );
}

function ProjectLinkDesktop3() {
  return (
    <div className="content-stretch flex h-[662px] items-start overflow-clip relative shrink-0 w-full" data-name="Project link" data-node-id="1:605">
      <SiteImage alt="garden full of hedges and flowers" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgProjectLink3} />
      <a className="hover:bg-[#4e6d0b] focus-visible:bg-[#4e6d0b] bg-[#1d231c] cursor-pointer h-[250px] relative shrink-0 w-[320px] max-w-full" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-name="Information container" data-node-id="1:606">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular',sans-serif] font-normal items-start justify-between leading-[1.3] p-[10px] relative size-full text-[16px] text-left text-white tracking-[-0.02em]">
          <p className="relative shrink-0 w-full" data-node-id="I1:606;1:796">
            Lush, layered textures
          </p>
          <ProjectDetailsDesktop4 />
        </div>
      </a>
    </div>
  );
}

function ImageSection4Desktop() {
  return (
    <div className="content-stretch flex flex-col items-end max-w-[1500px] relative shrink-0 w-full" data-name="Image section 4" data-node-id="1:604">
      <ProjectLinkDesktop3 />
    </div>
  );
}

function ProjectDetailsDesktop5() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Project details" data-node-id="I1:610;1:797">
      <p className="relative shrink-0 w-full" data-node-id="I1:610;1:798">
        Planting design, plant selection
      </p>
      <p className="relative shrink-0 w-full" data-node-id="I1:610;1:799">
        2025
      </p>
    </div>
  );
}

function ProjectLinkDesktop4() {
  return (
    <div className="content-stretch flex h-[325px] items-start relative shrink-0 w-[315px]" data-name="Project Link" data-node-id="1:609">
      <SiteImage alt="Concrete staircase" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgProjectLink4} />
      <div className="hover:bg-[#4e6d0b] focus-visible:bg-[#4e6d0b] bg-[#1d231c] h-[125px] relative shrink-0 w-[315px]" data-name="Information container" data-node-id="1:610">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular',sans-serif] font-normal items-start justify-between leading-[1.3] p-[10px] relative size-full text-[14px] text-white tracking-[-0.02em]">
          <p className="relative shrink-0 w-full" data-node-id="I1:610;1:796">
            Stone and foliage harmony
          </p>
          <ProjectDetailsDesktop5 />
        </div>
      </div>
    </div>
  );
}

function ProjectSectionDesktop2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Project Section" data-node-id="1:608">
      <ProjectLinkDesktop4 />
    </div>
  );
}

function ServicesInformationDesktop() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Services information" data-node-id="1:611">
      <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-[1.1] relative shrink-0 text-[24px] text-black tracking-[-0.02em] w-[625.725px]" data-node-id="1:612">
        We offer a full range of services including design, installation, and maintenance. Explore our services page to see how we can transform your outdoor space.
      </p>
      <a className="group hover:bg-[#d2fd9c] focus-visible:bg-[#d2fd9c] bg-[#273026] cursor-pointer relative rounded-[2px] shrink-0" href="/services" target="_blank" rel="noopener noreferrer" data-name="Button" data-node-id="1:613">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[14px] py-[11px] relative size-full">
            <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-none relative shrink-0 text-[14px] text-left text-white group-hover:text-black group-focus-visible:text-black tracking-[-0.01em] whitespace-nowrap" data-node-id="I1:613;1:791">
              View our services
            </p>
          </div>
        </div>
      </a>
    </div>
  );
}

function ImageSection5Desktop() {
  return (
    <div className="content-stretch flex flex-col items-end max-w-[1500px] py-[112px] relative shrink-0 w-full" data-name="Image section 5" data-node-id="1:607">
      <ProjectSectionDesktop2 />
      <ServicesInformationDesktop />
    </div>
  );
}

function MainDesktop() {
  return (
    <main className="content-stretch flex flex-col items-center relative shrink-0 w-full" tabIndex={-1} data-name="Main" data-node-id="1:580">
      <ImageSection1Desktop />
      <ImageSection2Desktop />
      <ImageSection3Desktop />
      <ImageSection4Desktop />
      <ImageSection5Desktop />
    </main>
  );
}

function FooterMainLinksDesktop() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start leading-[0] relative shrink-0 text-[0px] w-[297px]" data-name="Footer main links" data-node-id="1:618">
      <a className="block relative shrink-0" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-node-id="1:619">
        <p className="cursor-pointer leading-[1.3] text-[16px]">Company</p>
      </a>
      <a className="block cursor-pointer relative shrink-0" href="/services" target="_self" data-node-id="1:620">
        <p className="leading-[1.3] text-[16px]">Services</p>
      </a>
      <a className="block cursor-pointer relative shrink-0" href="/gallery" target="_self" data-node-id="1:621">
        <p className="leading-[1.3] text-[16px]">Gallery</p>
      </a>
    </div>
  );
}

function SecondRowDesktop() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0" data-name="Second row" data-node-id="1:624">
      <p className="leading-[1.3] relative shrink-0 text-[16px]" data-node-id="1:625">
        hello@figma.com
      </p>
      <a className="block leading-[0] relative shrink-0 text-[0px]" href="https://figma.com/sites" target="_blank" rel="noopener noreferrer" data-node-id="1:626">
        <p className="cursor-pointer leading-[1.3] text-[16px]">(646) 555-4561</p>
      </a>
    </div>
  );
}

function FooterContactInfoDesktop() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0" data-name="Footer contact info" data-node-id="1:622">
      <div className="leading-[0] relative shrink-0 text-[16px]" data-node-id="1:623">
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
    <div className="[word-break:break-word] content-stretch flex font-['Geist:Regular',sans-serif] font-normal items-start justify-between relative shrink-0 text-white tracking-[-0.02em] w-[557px] whitespace-nowrap" data-name="Footer top items" data-node-id="1:617">
      <FooterMainLinksDesktop />
      <FooterContactInfoDesktop />
    </div>
  );
}

function FooterHeadDesktop() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Footer head" data-node-id="1:615">
      <a aria-label="ADP company logo, goes to homepage" className="block cursor-pointer h-[27.616px] relative shrink-0 w-[332.602px]" href="/" target="_self" data-name="Logo" data-node-id="1:616">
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
    <a aria-label="Facebook" className="block h-[15.66px] relative shrink-0 w-[8.761px]" href="https://www.facebook.com/figmadesign/" target="_blank" rel="noopener noreferrer" data-name="Facebook" data-node-id="1:629">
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
    <a aria-label="Instagram" className="block relative shrink-0 size-[14.982px]" href="https://www.instagram.com/figma/" target="_blank" rel="noopener noreferrer" data-name="Instagram" data-node-id="1:631">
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
    <a aria-label="Watch us on TikTok" className="block overflow-clip relative shrink-0 size-[14.982px]" href="https://www.instagram.com/figma/" target="_blank" rel="noopener noreferrer" data-name="TikTok" data-node-id="1:633">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[15.038px] left-[calc(50%+0.33px)] top-[calc(50%-0.48px)] w-[13.033px]" data-name="Vector" data-node-id="1:634">
        <svg className="absolute block inset-0 size-full" fill="none" height="15.0376" preserveAspectRatio="none" viewBox="0 0 13.0333 15.0376" width="13.0333">
          <path d="M11.4102 3.21601C11.3087 3.16356 11.2099 3.10605 11.1142 3.04372C10.8358 2.85966 10.5805 2.64278 10.3539 2.39776C9.78686 1.74898 9.57509 1.0908 9.49708 0.629983H9.50022C9.43506 0.247482 9.462 0 9.46607 0H6.88348V9.98637C6.88348 10.1205 6.88348 10.253 6.87785 10.3839C6.87785 10.4002 6.87628 10.4152 6.87534 10.4328C6.87534 10.44 6.87534 10.4475 6.87377 10.455C6.87377 10.4569 6.87377 10.4588 6.87377 10.4607C6.84655 10.819 6.73169 11.1651 6.5393 11.4686C6.34691 11.7721 6.08288 12.0237 5.77044 12.2012C5.44481 12.3864 5.07652 12.4836 4.70188 12.4831C3.49862 12.4831 2.52341 11.502 2.52341 10.2902C2.52341 9.07852 3.49862 8.09736 4.70188 8.09736C4.92966 8.09715 5.15602 8.133 5.37259 8.20356L5.37572 5.57399C4.71829 5.48906 4.05038 5.54131 3.41415 5.72744C2.77792 5.91356 2.18716 6.22952 1.67915 6.65539C1.23402 7.04215 0.859794 7.50363 0.573316 8.01905C0.464299 8.20701 0.0529774 8.9623 0.00316773 10.1881C-0.0281591 10.8839 0.180791 11.6047 0.28041 11.9026V11.9089C0.343064 12.0843 0.585847 12.683 0.981505 13.1877C1.30055 13.5925 1.67749 13.9481 2.10019 14.2431V14.2368L2.10645 14.2431C3.35671 15.0926 4.74292 15.0369 4.74292 15.0369C4.98288 15.0272 5.78673 15.0369 6.6996 14.6043C7.71208 14.1247 8.28849 13.4101 8.28849 13.4101C8.65674 12.9831 8.94955 12.4965 9.15437 11.9712C9.38807 11.3569 9.46607 10.6201 9.46607 10.3256V5.02765C9.4974 5.04644 9.91467 5.32243 9.91467 5.32243C9.91467 5.32243 10.5158 5.70775 11.4538 5.95868C12.1267 6.13724 13.0333 6.17484 13.0333 6.17484V3.61105C12.7156 3.64551 12.0706 3.54526 11.4102 3.21601Z" fill="white" id="Vector" />
        </svg>
      </div>
    </a>
  );
}

function YouTubeDesktop() {
  return (
    <a aria-label="YouTube" className="block h-[11.587px] relative shrink-0 w-[17.721px]" href="https://www.youtube.com/figmadesign" target="_blank" rel="noopener noreferrer" data-name="YouTube" data-node-id="1:635">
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
    <div className="content-stretch cursor-pointer flex gap-[11.977px] items-center relative shrink-0" data-name="Socials" data-node-id="1:628">
      <FacebookDesktop />
      <InstagramDesktop />
      <TikTokDesktop />
      <YouTubeDesktop />
    </div>
  );
}

function CopyrightDesktop() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Copyright" data-node-id="1:637">
      <p className="[word-break:break-word] font-['Geist:Regular',sans-serif] font-normal leading-none relative shrink-0 text-[14px] text-white tracking-[-0.01em] whitespace-nowrap" data-node-id="1:638">
        © 2025 All Rights Reserved
      </p>
    </div>
  );
}

function FooterBottomDesktop() {
  return (
    <div className="content-stretch flex items-end justify-between py-[40px] relative shrink-0 w-full" data-name="Footer bottom" data-node-id="1:627">
      <SocialsDesktop />
      <CopyrightDesktop />
    </div>
  );
}

function FooterSectionDesktop() {
  return (
    <footer className="bg-[#1d231c] relative shrink-0 w-full" data-name="Footer section" data-node-id="1:614">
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
    <div className="bg-white content-stretch flex flex-col items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-1_579" data-height="4814.66015625" data-name="Desktop" data-node-id="1:579" data-width="1280">
      <NavigationContainerDesktop />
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
