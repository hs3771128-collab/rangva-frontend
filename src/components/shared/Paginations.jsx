import { Pagination } from "@mui/material";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

const Paginations = ({ numberOfPage }) => {
    const [searchParams] = useSearchParams();
    const pathname = useLocation().pathname;
    const params = new URLSearchParams(searchParams);
    const navigate = useNavigate();
    const paramValue = searchParams.get("page")
                ? Number(searchParams.get("page"))
                : 1;

    const onChangeHandler = (event, value) => {
        params.set("page", value.toString());
        navigate(`${pathname}?${params}`);
    };

    return(
        <Pagination
            count={numberOfPage}
            page={paramValue}
            defaultPage={1}
            siblingCount={0}
            boundaryCount={2}
            shape="rounded"
            onChange = {onChangeHandler}
            sx={{
                '& .MuiPaginationItem-root': {
                    color: '#201C17',
                    fontSize: 12.5,
                    borderColor: '#E8DFD2',
                },
                '& .MuiPaginationItem-root:hover': {
                    backgroundColor: 'rgba(201, 164, 92, 0.16)',
                },
                '& .MuiPaginationItem-root.Mui-selected': {
                    backgroundColor: '#17351F',
                    color: '#FAF5ED',
                },
                '& .MuiPaginationItem-root.Mui-selected:hover': {
                    backgroundColor: '#102616',
                },
            }}
            />
    )
};

export default Paginations;
