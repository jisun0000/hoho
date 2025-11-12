import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Button from '../components/Button';
import ArticleCard from '../components/ArticleCard';
import SearchBar from '../components/SearchBar';

const navLinks = [
  { href: '#', label: 'AI First' },
  { href: '#', label: 'Technology' },
  { href: '#', label: 'Design' },
];

const articles = [
  {
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD7FD9h0GGaWPx3KDARybWQVqQB2OO6rZ8AKsZkEMpMgziywSwgOiPvQb-MBdK_LvbaSys2_eLJIiXOoPZcTz9IgT6T0U3XV4SA46pACbWIByzT6V4d3csDMpYruAcJzrHvG3hhNUcJJI4yccjvQpzdEwVccyTtoUPMCo4BdoF8KujucHpb_2RoD6l8m6YacgMwqKKSb8YSJNZ8XL7oustFryos9cKUcaWkvIpSNaWTq6a8svj7xyIhsnA9ENMgvErOEcAsmKEyCbk',
    title: 'React 19 새로운 기능 완벽 가이드',
    author: '김민준',
    publishedAt: '2023년 10월 26일',
  },
  {
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC15XNU6Z4FhzFsnqY04zoTUpe3XzyEcnrAZapVGDCkSouFEJEGoFU5Cif6gSa2pCs-E8yWoHNlO2I35z0zGUlZPcc3ijmvauif39Gugx63DEcysG7XhcpOaGX9MTQpVokEvn78OgAfVWO-imNKFeK5DfCSBSEp_CfngtTvUTzNturD72p-BDE7sOKNOFbLslbP8iXH_uKy0zFtapsfshQFglIt0tIdTpBMr0R4W-q6B4MsKL8PfMJ6Dak05e3JgYRu_hgRPaGJ_Mg',
    title: '[영상] Python으로 시작하는 머신러닝',
    author: '이서연',
    publishedAt: '2023년 10월 24일',
    isVideo: true,
  },
  {
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAX_CjEYFYwovklIC4UOnr75xtPY2kC0qdg5Y2ybRSkjl3Swp5m-tuE4e2sX_fwUrDQsRwnhofQtDs7btkg74dduXCexQiYjAzcTvIp1HuXOKxLityzrNehKfpm6LBpxa1uMeKX97F1VtcGaB8Oh3JepTL4hs6qzChpL1yEwiXL_d2obMvPoSl9_5WhOt9HrGhJNhmMEJnFsjfJ_2OJ2s-W1Tc_8vHnPJ_pEleb8lkQR-4e5pyEmGEkjBAdadM8-fdlYHqMCs2t434',
    title: 'MSA 환경에서 효과적인 로깅 전략',
    author: '박지훈',
    publishedAt: '2023년 10월 22일',
  },
  {
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDI9uX7AHPBQsk93ZgYJZBN5YglL8526p02yrwZLQ_0PXW-iTTe_hZPhrfokzcYStFXkDFELYH_coUG3GvjdROlDs5AfQQxuBEJ1DYQgof6qlkogod4yPtY8AnCkpjh0NfLECLR6oZtb37y8vFZD4b4M5xkbW4zjGVoY0QnsCYwp0Ps6gvgGLAfqJ1M-ahxy2I9MWGEjxO1OOZ8aUkCJRiIIRDsiyvjMvcql4AOINMNDoTddiJ9eNQT47PyTIS6RotD-_i9_Zhou4g',
    title: 'Kubernetes를 활용한 무중단 배포 시스템 구축기',
    author: '최수아',
    publishedAt: '2023년 10월 20일',
  },
  {
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAoGoTYUsL1n2GnD7PLg_UMoCVOlhYCxbRzNfe2AyOPpHaN2DGkyEmWXDrGa2rd8ORFqwalsKSbSTQ3tuQysUBJGwdM5WGfqiJl6yErd_AHuUV8dzNkptOeo43iXy9EFAVT4gsuZSSjdWWFBeQ7dafOuT5e8vsZHXlkA8UIFPh8DUx7rlOVf_JHkCrpMFwRnhNbpDMEQ_K2zW7pS4HDDEY9qMBfuYRjOVbxIJiiJQpeFhqYw7Wyn4usJ9KN16GZOSpE-fPJ5dl-ygo',
    title: '대용량 데이터 처리를 위한 Airflow 도입 사례',
    author: '정현우',
    publishedAt: '2023년 10월 18일',
  },
  {
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWEEA9DukTJ9wwLuAQZK8oIrp8HAtIZqSzIACfuoJAk71HyE8pndejSS3p7kvnJfK4eLW0giPwl36uQwKfsTR-2G5A6VzdIYjRZij8eti_apkPqmSVH0QNV4VRJCFxoFEX-5l_C3VT4_TvGhZOn4hcM4q4ZqaeyK2oErzd5KsHrqRAmbVIix35yBYgGuvvqlQGnEJ1t8K1vralid5IBmN5ROoj8PRHvY-POpqZHajIiM-kb_5ng-kKexgX3oL8mJHVsuVrP1pV1IE',
    title: '웹 성능 최적화: Core Web Vitals 정복하기',
    author: '강예은',
    publishedAt: '2023년 10월 15일',
  },
];

const Screen5: React.FC = () => {
  return (
    <div className="font-display bg-background-dark text-white">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <Header navLinks={navLinks} />
          <main className="flex flex-1 justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
            <div className="layout-content-container flex flex-col w-full max-w-7xl">
              <div className="grid grid-cols-12 gap-8">
                <aside className="col-span-12 lg:col-span-3">
                  <div className="sticky top-24 flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                      <h3 className="text-sm font-semibold text-neutral-400">필터</h3>
                      <div className="flex flex-wrap gap-2">
                        <Button className="!rounded-full !border !border-neutral-700 !bg-neutral-800 !px-3 !py-1 !text-sm !text-white">전체</Button>
                        <Button className="!rounded-full !border !border-neutral-700 !bg-transparent !px-3 !py-1 !text-sm !text-neutral-400 hover:!bg-neutral-800">Frontend</Button>
                        <Button className="!rounded-full !border !border-neutral-700 !bg-transparent !px-3 !py-1 !text-sm !text-neutral-400 hover:!bg-neutral-800">Backend</Button>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className="text-sm font-semibold text-neutral-400">검색</h3>
                      <SearchBar placeholder="키워드 검색" />
                    </div>
                  </div>
                </aside>
                <div className="col-span-12 lg:col-span-9">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {articles.map((article, index) => (
                      <ArticleCard key={index} {...article} />
                    ))}
                  </div>
                  <nav aria-label="Pagination" className="flex items-center justify-center gap-4 pt-16">
                    <a className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-900 text-neutral-400 hover:bg-neutral-800" href="#">
                      <span className="material-symbols-outlined">chevron_left</span>
                    </a>
                    <a className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary bg-primary text-white" href="#">1</a>
                    <a className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-900 text-neutral-400 hover:bg-neutral-800" href="#">2</a>
                    <span className="text-neutral-400">...</span>
                    <a className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-900 text-neutral-400 hover:bg-neutral-800" href="#">10</a>
                    <a className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-900 text-neutral-400 hover:bg-neutral-800" href="#">
                      <span className="material-symbols-outlined">chevron_right</span>
                    </a>
                  </nav>
                </div>
              </div>
            </div>
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default Screen5;
