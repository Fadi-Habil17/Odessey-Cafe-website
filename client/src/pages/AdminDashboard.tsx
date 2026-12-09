import { useCallback, useEffect, useState } from "react";
import { AlertCircle, Plus, RefreshCw } from "lucide-react";
import AdminLayout from "../components/admin/AdminLayout";
import AdminItemsTable from "../components/admin/AdminItemsTable";
import ItemFormModal from "../components/admin/ItemFormModal";
import DeleteConfirmDialog from "../components/admin/DeleteConfirmDialog";
import CategoryManager from "../components/admin/CategoryManager";
import { fetchCategories, fetchMenuItems } from "../services/api";
import * as adminApi from "../services/api";
import type { Category, MenuItem, MenuItemFormData } from "../types";

type Tab = "items" | "categories";

export default function AdminDashboard() {
  const [tab, setTab] = useState<Tab>("items");
  const [items, setItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<MenuItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    setLoadError("");
    try {
      const [itemsData, categoriesData] = await Promise.all([
        fetchMenuItems("all"),
        fetchCategories(),
      ]);
      setItems(itemsData);
      setCategories(categoriesData);
    } catch {
      setLoadError("تعذر تحميل بيانات لوحة الإدارة. تحقق من الاتصال وحاول مجدداً.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  function openAddForm() {
    setEditingItem(null);
    setIsFormOpen(true);
  }

  function openEditForm(item: MenuItem) {
    setEditingItem(item);
    setIsFormOpen(true);
  }

  async function handleFormSubmit(data: MenuItemFormData) {
    if (editingItem) {
      await adminApi.updateMenuItem(editingItem._id, data);
    } else {
      await adminApi.createMenuItem(data);
    }
    await loadData();
  }

  async function handleConfirmDelete() {
    if (!deletingItem) return;
    setIsDeleting(true);
    try {
      await adminApi.deleteMenuItem(deletingItem._id);
      setDeletingItem(null);
      await loadData();
    } catch (error: unknown) {
      const message =
        (error as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        "تعذر حذف الصنف";
      window.alert(message);
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <AdminLayout title="إدارة الأصناف والأقسام">
      <div className="mb-5 flex flex-wrap items-center gap-2 rounded-xl border border-gold-100 bg-marble-50 p-2 shadow-sm">
        <button
          type="button"
          onClick={() => setTab("items")}
          className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all ${
            tab === "items"
              ? "bg-aegean-900 text-marble-50 shadow-card"
              : "text-aegean-700 hover:bg-marble-200"
          }`}
        >
          الأصناف
        </button>
        <button
          type="button"
          onClick={() => setTab("categories")}
          className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all ${
            tab === "categories"
              ? "bg-aegean-900 text-marble-50 shadow-card"
              : "text-aegean-700 hover:bg-marble-200"
          }`}
        >
          الأقسام
        </button>
      </div>

      {loadError && (
        <div
          role="alert"
          className="mb-4 flex flex-col gap-3 rounded-xl border border-wine-200 bg-wine-50 p-4 text-sm text-wine-700 sm:flex-row sm:items-center sm:justify-between"
        >
          <span className="flex items-center gap-2">
            <AlertCircle size={17} />
            {loadError}
          </span>
          <button
            type="button"
            onClick={() => void loadData()}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-wine-700 px-4 py-2 text-xs font-bold text-marble-50 transition-colors hover:bg-wine-800"
          >
            <RefreshCw size={13} />
            إعادة المحاولة
          </button>
        </div>
      )}

      {tab === "items" && (
        <>
          <div className="mb-3 flex justify-end">
            <button
              type="button"
              onClick={openAddForm}
              className="flex items-center gap-2 rounded-full bg-aegean-800 px-4 py-2.5 text-sm font-semibold text-marble-50 shadow-card transition-all hover:-translate-y-0.5 hover:bg-aegean-900"
            >
              <Plus size={16} />
              إضافة صنف جديد
            </button>
          </div>

          <AdminItemsTable
            items={items}
            categories={categories}
            isLoading={isLoading}
            onEdit={openEditForm}
            onDelete={setDeletingItem}
          />
        </>
      )}

      {tab === "categories" && (
        <CategoryManager
          categories={categories
            .filter((category): category is Category & { _id: string } => !!category._id)
            .map((category) => ({
              _id: category._id,
              slug: category.slug || category.id,
              nameAr: category.nameAr,
              nameEn: category.nameEn,
              sortOrder: category.sortOrder ?? 0,
            }))}
          onChanged={() => void loadData()}
        />
      )}

      <ItemFormModal
        isOpen={isFormOpen}
        categories={categories}
        editingItem={editingItem}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
      />

      <DeleteConfirmDialog
        isOpen={!!deletingItem}
        itemName={deletingItem?.nameAr || ""}
        isDeleting={isDeleting}
        onCancel={() => setDeletingItem(null)}
        onConfirm={handleConfirmDelete}
      />
    </AdminLayout>
  );
}
