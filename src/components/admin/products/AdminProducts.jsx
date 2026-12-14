import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FaBoxOpen,
  FaEdit,
  FaEye,
  FaImage,
  FaPlus,
  FaTrashAlt,
} from "react-icons/fa";
import toast from "react-hot-toast";
import { useDashboardProductFilter } from "../../../hooks/useProductFilter";
import {
  addToCart,
  deleteProduct,
} from "../../../store/actions";
import { formatPrice } from "../../../utils/formatPrice";
import { imageUrl, isAdminConsole } from "../../../utils";
import { btnPrimary, btnIcon } from "../ui/styles";
import PageHeader from "../ui/PageHeader";
import AdminTable from "../ui/AdminTable";
import Pagination from "../ui/Pagination";
import EmptyState from "../ui/EmptyState";
import InlineError from "../ui/InlineError";
import Modal from "../../shared/Modal";
import AddProductForm from "./AddProductForm";
import DeleteModal from "../../shared/DeleteModal";
import ImageUploadForm from "./ImageUploadForm";
import ProductViewModal from "../../shared/ProductViewModal";

const stockTone = (quantity) => {
  const value = Number(quantity) || 0;
  if (value === 0) return "border-[#f3cdc8] bg-[#fbe6e4] text-[#9c3126]";
  if (value <= 10) return "border-[#f2e0b3] bg-[#fdf3dc] text-[#8a6410]";
  return "border-[#d5e2cd] bg-[#e9efe5] text-[#4d6647]";
};

const AdminProducts = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const { products, pagination } = useSelector((state) => state.products);
  const { isLoading, errorMessage } = useSelector((state) => state.errors);
  const { user } = useSelector((state) => state.auth);
  const isAdmin = isAdminConsole(user);

  const [openUpdateModal, setOpenUpdateModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [openAddModal, setOpenAddModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [openProductViewModal, setOpenProductViewModal] = useState(false);
  const [openImageUploadModal, setOpenImageUploadModal] = useState(false);
  const [loader, setLoader] = useState(false);

  useDashboardProductFilter();

  const rows = (products || []).map((item) => ({
    id: item.productId,
    productName: item.productName,
    description: item.description,
    discount: item.discount,
    image: item.image,
    price: item.price,
    quantity: item.quantity,
    specialPrice: item.specialPrice,
    brand: item.brand,
    department: item.department,
    categoryName: item.categoryName,
    variants: item.variants,
  }));

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setOpenUpdateModal(true);
  };

  const handleDelete = (product) => {
    setSelectedProduct(product);
    setOpenDeleteModal(true);
  };

  const handleImageUpload = (product) => {
    setSelectedProduct(product);
    setOpenImageUploadModal(true);
  };

  const handleProductView = (product) => {
    setSelectedProduct(product);
    setOpenProductViewModal(true);
  };

  const onDeleteHandler = () => {
    dispatch(
      deleteProduct(
        setLoader,
        selectedProduct?.id,
        toast,
        setOpenDeleteModal,
        isAdmin,
      ),
    );
  };

  const goToPage = (nextPage) => {
    navigate(`${pathname}?page=${nextPage + 1}`);
  };

  const columns = [
    {
      key: "productName",
      header: "Product",
      primary: true,
      render: (row) => (
        <div className="flex items-center gap-3">
          <span className="h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-line bg-sand">
            {row.image ? (
              <img
                src={imageUrl(row.image)}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover"
              />
            ) : null}
          </span>
          <div className="min-w-0">
            <p className="truncate text-[12.5px] font-semibold text-ink">
              {row.productName}
            </p>
            <p className="truncate text-[11px] text-muted">
              {row.brand || "—"}
              {row.variants?.length ? ` · ${row.variants.length} variant` : ""}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "categoryName",
      header: "Category",
      render: (row) => (
        <div>
          <p className="text-[12px] text-ink">{row.categoryName || "—"}</p>
          <p className="text-[10.5px] uppercase tracking-[0.06em] text-muted">
            {row.department || "—"}
          </p>
        </div>
      ),
    },
    {
      key: "price",
      header: "Price",
      align: "right",
      render: (row) => (
        <div>
          <p className="text-[12.5px] font-semibold text-ink">
            {formatPrice(row.specialPrice || row.price)}
          </p>
          {Number(row.discount) > 0 && (
            <p className="text-[10.5px] text-muted line-through">
              {formatPrice(row.price)}
            </p>
          )}
        </div>
      ),
    },
    {
      key: "quantity",
      header: "Stock",
      align: "center",
      render: (row) => (
        <span
          className={`inline-flex rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${stockTone(
            row.quantity,
          )}`}
        >
          {Number(row.quantity) || 0}
        </span>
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
            onClick={() => handleProductView(row)}
            className={btnIcon}
            title="View product"
            aria-label={`View ${row.productName}`}
          >
            <FaEye size={11} />
          </button>
          <button
            type="button"
            onClick={() => handleImageUpload(row)}
            className={btnIcon}
            title="Change image"
            aria-label={`Change image for ${row.productName}`}
          >
            <FaImage size={11} />
          </button>
          <button
            type="button"
            onClick={() => handleEdit(row)}
            className={btnIcon}
            title="Edit product"
            aria-label={`Edit ${row.productName}`}
          >
            <FaEdit size={11} />
          </button>
          <button
            type="button"
            onClick={() => handleDelete(row)}
            className={`${btnIcon} hover:border-red-300 hover:text-red-600`}
            title="Delete product"
            aria-label={`Delete ${row.productName}`}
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
        title={isAdmin ? "All products" : "My products"}
        description={
          isAdmin
            ? "Store ki poori catalogue — add, edit, image aur stock manage karein."
            : "Aapke products aur unka stock."
        }
      >
        <button
          type="button"
          onClick={() => setOpenAddModal(true)}
          className={btnPrimary}
        >
          <FaPlus size={10} /> Add product
        </button>
      </PageHeader>

      {errorMessage && !isLoading ? (
        <InlineError message={errorMessage} />
      ) : (
        <AdminTable
          columns={columns}
          rows={rows}
          loading={isLoading && rows.length === 0}
          empty={
            <EmptyState
              Icon={FaBoxOpen}
              title="No products yet"
              description="Add product se apni pehli listing banayein."
              action={
                <button
                  type="button"
                  onClick={() => setOpenAddModal(true)}
                  className={btnPrimary}
                >
                  <FaPlus size={10} /> Add product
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
        open={openUpdateModal || openAddModal}
        setOpen={openUpdateModal ? setOpenUpdateModal : setOpenAddModal}
        title={openUpdateModal ? "Update product" : "Add product"}
      >
        <AddProductForm
          setOpen={openUpdateModal ? setOpenUpdateModal : setOpenAddModal}
          product={selectedProduct}
          update={openUpdateModal}
        />
      </Modal>

      <Modal
        open={openImageUploadModal}
        setOpen={setOpenImageUploadModal}
        title="Add product image"
      >
        <ImageUploadForm
          setOpen={setOpenImageUploadModal}
          product={selectedProduct}
        />
      </Modal>

      <DeleteModal
        open={openDeleteModal}
        setOpen={setOpenDeleteModal}
        loader={loader}
        title="Delete product"
        onDeleteHandler={onDeleteHandler}
      />

      <ProductViewModal
        open={openProductViewModal}
        setOpen={setOpenProductViewModal}
        product={{
          ...selectedProduct,
          image: selectedProduct?.image
            ? imageUrl(selectedProduct.image)
            : undefined,
        }}
        isAvailable={selectedProduct?.quantity > 0}
        addToCartHandler={(cartItem) => dispatch(addToCart(cartItem, 1, toast))}
      />
    </div>
  );
};

export default AdminProducts;
