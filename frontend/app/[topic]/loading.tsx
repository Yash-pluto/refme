import { Skeleton } from "../components/Skeleton";

const themeClasses = {
  page: "bg-[#FFFFFF] text-[#111111] dark:bg-[#050505] dark:text-[#F5F5F5]",
  sidebar: "bg-[#F7F7F7] dark:bg-[#101010]",
  header: "bg-[#FFFFFF]/90 dark:bg-[#050505]/90",
  border: "border-[#E5E5E5] dark:border-[#222222]",
};

const topicWidths = [
  "w-3/4",
  "w-1/2",
  "w-5/6",
  "w-2/3",
  "w-4/5",
  "w-3/5",
  "w-11/12",
  "w-2/3",
];

export default function TopicLoading() {
  return (
    <div
      className={`${themeClasses.page} flex min-h-screen flex-col overflow-hidden font-sans`}
      role="status"
      aria-label="Loading reference"
      aria-busy="true"
    >
      <span className="sr-only">Loading reference...</span>

      <header
        className={`sticky top-0 z-40 h-16 border-b ${themeClasses.border} ${themeClasses.header} backdrop-blur-md`}
        aria-hidden="true"
      >
        <div className="mx-auto flex h-full max-w-[1700px] items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <Skeleton className="h-7 w-7 rounded-lg" />
            <Skeleton className="hidden h-3 w-14 rounded lg:block" />
          </div>

          <div className="mx-auto flex max-w-2xl flex-1 justify-center px-4">
            <Skeleton className="h-9 w-full rounded-full" />
          </div>

          <Skeleton className="h-9 w-[70px] shrink-0 rounded-full" />
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[1700px] flex-1">
        <aside
          className={`sticky top-16 hidden h-[calc(100vh-4rem)] w-[280px] shrink-0 overflow-hidden border-r lg:block ${themeClasses.sidebar} ${themeClasses.border}`}
          aria-hidden="true"
        >
          <div className="px-5 py-8">
            <div className="mb-8 flex items-center gap-2">
              <Skeleton className="h-3 w-3 rounded-sm" />
              <Skeleton className="h-3 w-16 rounded" />
            </div>
            <div className="space-y-2.5">
              {topicWidths.map((width, index) => (
                <div
                  key={index}
                  className={`flex h-9 items-center gap-3 rounded-lg px-3 ${
                    index === 2 ? "bg-black/[0.04] dark:bg-white/[0.05]" : ""
                  }`}
                >
                  <Skeleton className="h-4 w-4 shrink-0 rounded" />
                  <Skeleton className={`h-3.5 rounded ${width}`} />
                </div>
              ))}
            </div>
          </div>
        </aside>

        <main className="relative flex min-w-0 flex-1 flex-col">
          <div
            className={`sticky top-16 z-30 flex items-center gap-2 overflow-hidden whitespace-nowrap border-b px-5 py-3 ${themeClasses.border} ${themeClasses.header} md:px-10 xl:px-16`}
            aria-hidden="true"
          >
            <Skeleton className="h-4 w-4 shrink-0 rounded" />
            <Skeleton className="h-3 w-20 shrink-0 rounded" />
            <Skeleton className="h-3 w-28 shrink-0 rounded" />
          </div>

          <div
            className="mx-auto w-full max-w-4xl flex-1 px-5 pb-16 pt-8 md:px-10 lg:pt-10 xl:px-16"
            aria-hidden="true"
          >
            <div className="mb-6 space-y-3">
              <Skeleton className="h-10 w-3/4 max-w-md rounded-lg sm:h-12" />
              <Skeleton className="h-4 w-full max-w-2xl rounded" />
              <Skeleton className="h-4 w-5/6 max-w-xl rounded" />
            </div>

            <div className="mb-10 space-y-3">
              <Skeleton className="h-4 w-full rounded" />
              <Skeleton className="h-4 w-full rounded" />
              <Skeleton className="h-4 w-11/12 rounded" />
              <Skeleton className="h-4 w-4/5 rounded" />
            </div>

            <div className="mb-10 rounded-xl border border-[#E5E5E5] bg-zinc-50 p-5 dark:border-[#222222] dark:bg-[#101010]">
              <div className="mb-5 flex items-center gap-2">
                <Skeleton className="h-3 w-3 rounded-full" />
                <Skeleton className="h-3 w-24 rounded" />
              </div>
              <div className="space-y-3">
                {[0, 1, 2, 3, 4].map((line, index) => (
                  <Skeleton
                    key={line}
                    className={`h-3 rounded ${index === 4 ? "w-2/3" : "w-full"}`}
                  />
                ))}
              </div>
            </div>

            <div className="mb-6 space-y-3">
              <Skeleton className="h-7 w-2/3 max-w-xs rounded-md" />
              <Skeleton className="h-4 w-full rounded" />
              <Skeleton className="h-4 w-5/6 rounded" />
            </div>

            <div className="mb-10 space-y-3">
              <Skeleton className="h-4 w-full rounded" />
              <Skeleton className="h-4 w-11/12 rounded" />
              <Skeleton className="h-4 w-3/4 rounded" />
            </div>

            <div className="rounded-xl border border-[#E5E5E5] bg-zinc-50 p-5 dark:border-[#222222] dark:bg-[#101010]">
              <Skeleton className="mb-5 h-3 w-28 rounded" />
              <div className="space-y-3">
                {[0, 1, 2].map((line, index) => (
                  <Skeleton
                    key={line}
                    className={`h-3 rounded ${index === 2 ? "w-1/2" : "w-4/5"}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </main>

        <aside
          className={`sticky top-16 hidden h-[calc(100vh-4rem)] w-[260px] shrink-0 overflow-hidden border-l xl:block ${themeClasses.sidebar} ${themeClasses.border}`}
          aria-hidden="true"
        >
          <div className="px-6 py-10">
            <Skeleton className="mb-6 h-3 w-24 rounded" />
            <div className="space-y-6">
              {[0, 1, 2, 3].map((group) => (
                <div key={group} className="space-y-3">
                  <Skeleton className="h-3 w-4/5 rounded" />
                  {group < 2 && (
                    <div className="ml-1 space-y-3 border-l border-[#E5E5E5] pl-3 dark:border-[#222222]">
                      <Skeleton className="h-2.5 w-4/5 rounded" />
                      <Skeleton className="h-2.5 w-2/3 rounded" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
