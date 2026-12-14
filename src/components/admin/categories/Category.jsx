import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { FaEdit, FaFolderOpen, FaPlus, FaTrashAlt } from "react-icons/fa";
import toast from "react-hot-toast";

import Modal from "../../shared/Modal";
import AddCategoryForm from "./AddCategoryForm";
import { DeleteModal } from "../../shared/DeleteModal";
import useCategoryFilter from "../../../hooks/useCategoryFilter";
import { deleteCategoryDashboardAction } from "../../../store/actions";
import { btnPrimary, btnIcon } from "../ui/styles";
import PageHeader from "../ui/PageHeader";
import AdminTable from "../ui/AdminTable";
import Pagination from "../ui/Pagination";
import EmptyState from "../ui/EmptyState";
import InlineError from "../ui/InlineError";

const Category = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [openModal, setOpenModal] = useState(false);
  const [openUpdateModal, setOpenUpdateModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const { categoryLoader, errorMessage } = useSelector(
    (state) => state.errors,
  );
  const { categories, pagination } = useSelector((state) => state.products);

  useCategoryFilter();

  const rows = (categories || []).map((item) => ({
    id: item.categoryId,
    categoryName: item.categoryName,
    version: item.version,
  }));

  const handleEdit = (category) => {
    setSelectedCategory(category);
    setOpenUpdateModal(true);
  };

  const handleDelete = (category) => {
    setSelectedCategory(category);
    setOpenDeleteModal(true);
  };

  const onDeleteHandler = () => {
    dispatch(
      deleteCategoryDashboardAction(
        setOpenDeleteModal,
        selectedCategory?.id,
        toast,
      ),
    );
  };

  const goToPage = (nextPage) => {
    navigate(`${pathname}?page=${nextPage + 1}`);
  };

  const columns = [
    {
      key: "categoryName",
      header: "Category",
      primary: true,
      render: (row) => (
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-ivory text-terra">
            <FaFolderOpen size={12} />
          </span>
          <span className="font-medium text-ink">{row.categoryName}</span>
        </div>
      ),
    },
    {
      key: "id",
      header: "ID",
      align: "center",
      render: (row) => (
        <span className="text-[12px] text-muted">#{row.id}</span>
      ),
    },
    {
      key: "version",
      header: "Version",
      align: "center",
      mobile: false,
      render: (row) => (
        <span className="text-[12px] text-muted">{row.version ?? "—"}</span>
      ),
    },
    {
      key: "actions",
      header: "",
      align: "right",
      render: (row) => (
        <div className="flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={() => handleEdit(row)}
            className={btnIcon}
            title="Edit category"
            aria-label={`Edit ${row.categoryName}`}
          >
            <FaEdit size={11} />
          </button>
          <button
            type="button"
            onClick={() => handleDelete(row)}
            className={`${btnIcon} hover:border-red-300 hover:text-red-600`}
            title="Delete category"
            aria-label={`Delete ${row.categoryName}`}
          >
            <FaTrashAlt size={11} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Catalog"
        title="Categories"
        description="Storefront navigation aur product grouping yahin se control hoti hai."
      >
        <button
          type="button"
          onClick={() => setOpenModal(true)}
          className={btnPrimary}
        >
          <FaPlus size={10} /> Add category
        </button>
      </PageHeader>

      {errorMessage && !categoryLoader ? (
        <InlineError message={errorMessage} />
      ) : (
        <AdminTable
          columns={columns}
          rows={rows}
          loading={categoryLoader && rows.length === 0}
          empty={
            <EmptyState
              Icon={FaFolderOpen}
              title="No categories yet"
              description="Products group karne ke liye pehli category banayein."
              action={
                <button
                  type="button"
                  onClick={() => setOpenModal(true)}
                  className={btnPrimary}
                >
                  <FaPlus size={10} /> Add category
                </button>
              }
            />
          }
          footer={
            rows.length > 0 ? (
              <Pagination
                page={pagination?.pageNumber ?? 0}
                totalPages={pagination?.totalPages ?? 0}
                totalElements={pagination?.totalElements ?? 0}
                pageSize={pagination?.pageSize || 12}
                onChange={goToPage}
              />
            ) : null
          }
        />
      )}

      <Modal
        open={openUpdateModal || openModal}
        setOpen={openUpdateModal ? setOpenUpdateModal : setOpenModal}
        title={openUpdateModal ? "Update category" : "Add category"}
      >
        <AddCategoryForm
          setOpen={openUpdateModal ? setOpenUpdateModal : setOpenModal}
          open={categoryLoader}
          category={selectedCategory}
          update={openUpdateModal}
        />
      </Modal>

      <DeleteModal
        open={openDeleteModal}
        loader={categoryLoader}
        setOpen={setOpenDeleteModal}
        title="Are you sure you want to delete this category?"
        onDeleteHandler={onDeleteHandler}
      />
    </div>
  );
};

export default Category;
