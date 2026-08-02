
type Props = {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
};

const Pagination = ({currentPage, totalPages, onPageChange}:Props) =>{

    const start = Math.max(1, currentPage - 2);
    const end = Math.min(totalPages, currentPage + 2);

    const pages = [];

    for (let i = start; i <= end; i++) {
        pages.push(i);
    }

    return (
        <div className="flex justify-center items-center w-full p-8">
            {currentPage > 1 && (
                <button className="bg-red-700/70 text-white rounded-3xl p-1 px-2 cursor-pointer m-1" onClick={() => onPageChange(currentPage - 1)}>
                    ←
                </button>
            )}

            {pages.map((page) => (
                <button
                    key={page}
                    onClick={() => onPageChange(page)}
                    className={page === currentPage ? "bg-red-900/70 text-gray-200 rounded-lg p-2 px-4 cursor-pointer" : "bg-red-700/70 text-white rounded-lg px-4 p-2 cursor-pointer"}
                >
                    {page}
                </button>
            ))}

            {currentPage < totalPages && (
                <button className="bg-red-700/70 text-white rounded-3xl p-1 px-2 cursor-pointer m-1" onClick={() => onPageChange(currentPage + 1)}>
                    →
                </button>
            )}
        </div>
    );
}
export default Pagination;