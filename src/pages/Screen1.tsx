import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Button from '../components/Button';
import SearchBar from '../components/SearchBar';
import VideoCard from '../components/VideoCard';

const navLinks = [
  { href: '#', label: 'AI First' },
  { href: '#', label: 'Technology' },
  { href: '#', label: 'Design' },
];

const videos = [
  {
    thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAk_q_lZPUcgMT_zj65KRdNVSaGXF5lTPs9ixDd-HFWUgYCjj5qRAsDiIdpENSCANNuiwDicbwtzYktQv8NuqfPRJSEhKREj0c99sHMXu3cr6lia0GQ2ENeQnUGG_wqmKorv1x2ETrZ7a3pyoVUPkWg_1LcJKfG-FLcy0hYP1rXpsYesju570U6d5lGF5A8Ii5nX-QqerxK6QKt9JgoBN8NambsNzXm2r3j7CrDDeLJtaIJ82l6b4Wqmdn1jHFfsUqmhhhxGLa1DrM',
    title: '초보자를 위한 Docker 컨테이너 활용법',
    description: 'Docker를 처음 접하는 개발자를 위해 기본 개념부터 실제 배포까지 다루는 튜토리얼입니다.',
    tag: 'DevOps',
    duration: '15:30',
    publishedAt: '2주 전',
  },
  {
    thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJ13x9Py-WWFXoJwYEeBtQNoGtqUEGOQonQa5jOzBe7Lq2VrAAt8pzNcwrQS5lS6sgYcOfqlmtlP-8mAmy779Ybix8NvBRy042-yn8U7GtNvNC2l7c-UtNOceqyhtFPaSlaAy_jkCyj7GrATqSwU4pv_9J1Si2yHesmAVFB-iSxqbX_6qkCsjFKztqW8XwbjEOb_bfO5Th6Klsc-CQtV_8jPlHnTDR5Bra2Y2Y_G47i8VJABFm4BM-ahWFeqZXH5i_0uzpa9jFC-4',
    title: 'React 상태 관리: Zustand 시작하기',
    description: '복잡한 Redux 대신 가볍고 직관적인 상태 관리 라이브러리 Zustand의 기본 사용법을 알아봅니다.',
    tag: 'Frontend',
    duration: '22:10',
    publishedAt: '1개월 전',
  },
  {
    thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAh2Orr1X4iExBL9VioZSiEec6uphz0qlu-EXg6e0Az2zt5Q7TLHmy8-bGph6P-HLQh1usnwZ2oT3ELS0Ith6A-MVkg2J886mLeLje_Js54etNn9HoUxGtbXRMnmdyvQR0EZB2cUSQAEigIjFdXc0E_xCmS9USPU-HEPx_6Aa6nxSOTR4hCbGP6oLpCCdUy9sDrKsGFTm5zerFoKyI7j8qP8sRV2T7qw3tmMW_yi_bwunkCpKJKT3D7TYINZrqtfXGo8IWDridHjow',
    title: 'Python과 FastAPI로 REST API 구축하기',
    description: '현대적이고 빠른 웹 프레임워크인 FastAPI를 사용하여 효율적인 백엔드 API를 만드는 방법을 소개합니다.',
    tag: 'Backend',
    duration: '18:45',
    publishedAt: '3개월 전',
  },
  {
    thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBK6n4mtG4j0TkFwP6n3iXu_JzWhbCIaHAgkKj4pIwIFEOXWNkEAiigSIkRei-PGcmDV3wXMZmUlcE2cAbJ9u0seZUiooFhGkoL8arWCMg2FSlvuLcecPCWmNONc4rhjQk7KqZTmPSrLy0HqfhnUrkRp2M6i5MXf2mlQiyTCHbAmPZjzUzzZA_cV6UCnUJ7DYjzLVE1Ba1xNWW6uGUxIPQLCLR78N3Spm4YTPIjfGcGYFlIYFr8g20vCTHRistd3QXJ_MUpf5ghlVo',
    title: 'PyTorch를 이용한 딥러닝 모델 훈련 A-Z',
    description: '데이터 전처리부터 모델 구축, 훈련 및 평가까지 PyTorch 딥러닝 파이프라인의 모든 것을 다룹니다.',
    tag: 'AI/ML',
    duration: '35:12',
    publishedAt: '5일 전',
  },
  {
    thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlrk76xESRufhWOxI_e4FCst-kAs4FDs0Hf5EHs1vajVSm-NTqyCefVy8WtriyT8neYlaKzpEm0v8zFqy2bECV_vnf6ODwEDmB6ybpxzBizoCArM3BkBI8tuyvrQKtBHD5uVvif07hY5jOUSF610zt8i1kx8Xi7c74QNRZEdg5hynxOgNlV1BwRGqfOeVPWyUckMwYzuGISq3g1K7kWb748nWvzQWDHZGKepBn7mNNp_zfdzNhrwYsASqUv3xxPu0YStjBLnAbPC0',
    title: 'TypeScript 제네릭, 제대로 이해하고 사용하기',
    description: '재사용 가능하고 타입-세이프한 컴포넌트를 만들기 위한 TypeScript 제네릭의 핵심 개념을 설명합니다.',
    tag: 'Frontend',
    duration: '12:55',
    publishedAt: '3주 전',
  },
  {
    thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABZVvnRidT7SSqkIv9RENDQoVk-x8Rr48PGL1pxflD683XcGAfzffjw0-t7WXjyJ40CUFaPpJwDlAZyBUHkbg7Cb0CqMo_Xr-1Uy3aHnDJeqATiPnE5h8hg74Qdx8jsupZyHsVXrgL6uVD3MWSNmkmbMtLhBuQydHmrLAAi2uQv6PF24RaOgOc8AylX8FZB97pn5zbGCZ3m5pRFp3jjDPRH9zDv96POrtIMUFwVhumb2aRM-C6lkh8MR3F0JqCffZwehphksiRX-E',
    title: 'Kubernetes 기초: 파드와 디플로이먼트',
    description: '컨테이너 오케스트레이션의 표준, 쿠버네티스의 핵심 개념인 파드와 디플로이먼트에 대해 알아봅니다.',
    tag: 'DevOps',
    duration: '28:02',
    publishedAt: '2개월 전',
  },
];

const Screen1: React.FC = () => {
  return (
    <div className="bg-background-dark font-display text-gray-200">
      <div className="relative flex h-auto min-h-screen w-full flex-col">
        <Header navLinks={navLinks} actionButton={<Button>구독하기</Button>} />
        <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
          <div className="flex flex-col gap-8 md:gap-12">
            <div className="flex flex-col items-center text-center gap-4">
              <p className="text-white text-3xl md:text-4xl font-bold leading-tight tracking-[-0.033em]">엄선된 기술 동영상, 튜토리얼, 그리고 컨퍼런스 발표 영상</p>
              <p className="text-gray-400 text-base md:text-lg font-normal leading-normal max-w-2xl">최신 기술 트렌드와 깊이 있는 지식을 동영상 콘텐츠로 만나보세요. 여러분의 성장을 도와줄 다양한 주제의 영상들이 준비되어 있습니다.</p>
            </div>
            <div className="flex flex-col lg:flex-row items-center gap-4">
              <SearchBar placeholder="관심 있는 기술이나 주제를 검색해보세요" />
              <div className="flex-shrink-0">
                <div className="relative">
                  <select className="form-select appearance-none w-full lg:w-40 h-12 rounded-lg bg-gray-900 border-2 border-gray-800 text-white pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-primary/80 focus:border-primary/50">
                    <option>최신순</option>
                    <option>인기순</option>
                  </select>
                  <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">expand_more</span>
                </div>
              </div>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
              <div className="flex gap-3">
                <Button className="!bg-white !text-black">All</Button>
                <Button variant="secondary">Frontend</Button>
                <Button variant="secondary">Backend</Button>
                <Button variant="secondary">AI/ML</Button>
                <Button variant="secondary">DevOps</Button>
                <Button variant="secondary">Data Science</Button>
                <Button variant="secondary">Cloud</Button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos.map((video, index) => (
                <VideoCard key={index} {...video} />
              ))}
            </div>
            <div className="flex justify-center pt-8">
              <Button variant="secondary" className="rounded-full !h-12 !px-6">더보기</Button>
            </div>
          </div>
        </main>
        <Footer links={[{ href: '#', label: '개인정보 처리방침' }, { href: '#', label: '이용약관' }, { href: '#', label: '문의하기' }]} />
      </div>
    </div>
  );
};

export default Screen1;
