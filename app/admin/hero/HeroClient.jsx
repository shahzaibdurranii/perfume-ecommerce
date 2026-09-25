"use client";

import { useState } from "react";
import {
  Plus,
  Edit2,
  Trash2,
  Download,
  CheckCircle2,
  XCircle,
  ExternalLink,
  Sliders,
  Eye,
  EyeOff,
  MoveUp,
  MoveDown,
  Info,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import HeroSlideModal from "./HeroSlideModal";
import {
  deleteHeroSlideAction,
  updateHeroSlideAction,
  seedDefaultHeroSlidesAction,
} from "@/app/actions/hero.actions";
import ConfirmModal from "@/components/admin/ConfirmModal";
import AlertModal from "@/components/admin/AlertModal";

export default function HeroClient({ initialSlides = [] }) {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSlide, setEditingSlide] = useState(null);
  const [seeding, setSeeding] = useState(false);

  // Modals state
  const [slideToDelete, setSlideToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [alertState, setAlertState] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "error",
  });

  const activeSlides = initialSlides.filter((s) => s.isActive);
  const inactiveSlides = initialSlides.filter((s) => !s.isActive);

  function handleCreate() {
    setEditingSlide(null);
    setModalOpen(true);
  }

  function handleEdit(slide) {
    setEditingSlide(slide);
    setModalOpen(true);
  }

  function handleDeleteClick(slide) {
    setSlideToDelete(slide);
  }

  async function handleConfirmDelete() {
    if (!slideToDelete) return;
    setIsDeleting(true);

    try {
      const res = await deleteHeroSlideAction(slideToDelete.id);
      if (res.success) {
        setSlideToDelete(null);
        router.refresh();
      } else {
        setAlertState({
          isOpen: true,
          title: "Delete Failed",
          message: res.error || "Failed to delete hero slide.",
          type: "error",
        });
      }
    } catch (err) {
      setAlertState({
        isOpen: true,
        title: "Delete Error",
        message: err.message || "An unexpected error occurred.",
        type: "error",
      });
    } finally {
      setIsDeleting(false);
    }
  }

  async function handleSeedStarterSlides() {
    setSeeding(true);
    try {
      const res = await seedDefaultHeroSlidesAction();
      if (res.success) {
        router.refresh();
      } else {
        setAlertState({
          isOpen: true,
          title: "Import Error",
          message: res.error || "Failed to load starter slides.",
          type: "error",
        });
      }
    } catch (err) {
      setAlertState({
        isOpen: true,
        title: "Import Error",
        message: err.message || "An unexpected error occurred.",
        type: "error",
      });
    } finally {
      setSeeding(false);
    }
  }

  async function handleToggleActive(slide) {
    try {
      const res = await updateHeroSlideAction(slide.id, {
        isActive: !slide.isActive,
      });
      if (res.success) {
        router.refresh();
      } else {
        setAlertState({
          isOpen: true,
          title: "Update Error",
          message: res.error || "Failed to update slide status.",
          type: "error",
        });
      }
    } catch (err) {
      setAlertState({
        isOpen: true,
        title: "Update Error",
        message: err.message || "An unexpected error occurred.",
        type: "error",
      });
    }
  }

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-200 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Sliders className="w-6 h-6 text-[var(--color-gold)]" />
            <h1 className="text-2xl font-serif font-semibold text-gray-900">
              Hero Banner Carousel
            </h1>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Create, order, and customize full-screen promotional slides with high-res imagery and call-to-action buttons.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {initialSlides.length === 0 && (
            <button
              onClick={handleSeedStarterSlides}
              disabled={seeding}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-amber-900 bg-amber-50 border border-amber-300 rounded-sm hover:bg-amber-100 transition-colors cursor-pointer disabled:opacity-50"
            >
              <Download size={14} className="text-[var(--color-gold)]" />
              <span>{seeding ? "Loading..." : "Load 3 Starter Slides"}</span>
            </button>
          )}
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-gray-700 bg-white border border-gray-200 rounded-sm hover:bg-gray-50 hover:text-[var(--color-gold)] transition-colors"
          >
            <ExternalLink size={14} />
            <span>Preview Homepage</span>
          </Link>
          <button
            onClick={handleCreate}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[var(--color-charcoal)] hover:bg-[var(--color-gold)] text-white text-xs font-medium uppercase tracking-wider transition-colors rounded-sm shadow-xs cursor-pointer"
          >
            <Plus size={15} />
            <span>Add Slide</span>
          </button>
        </div>
      </div>

      {/* Info notice */}
      <div className="bg-amber-50/70 border border-amber-200/80 p-3.5 rounded-sm flex items-start gap-3 text-xs text-amber-900">
        <Info size={16} className="shrink-0 text-[var(--color-gold)] mt-0.5" />
        <div className="space-y-0.5">
          <span className="font-semibold">Dynamic Carousel System</span>
          <p className="text-amber-800 text-[11px] leading-relaxed">
            Active slides automatically rotate every 5.5 seconds on the store homepage. If no custom slides are saved in the database, the storefront displays the 3 built-in luxury starter slides. Once you add or load slides, your database slides take over completely.
          </p>
        </div>
      </div>

      {/* Slide Count Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200 p-4 rounded-sm shadow-2xs">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
            Total Slides
          </span>
          <p className="text-2xl font-bold text-gray-900 mt-1 font-serif">
            {initialSlides.length}
          </p>
        </div>
        <div className="bg-white border border-gray-200 p-4 rounded-sm shadow-2xs">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-600">
            Live on Store
          </span>
          <p className="text-2xl font-bold text-emerald-700 mt-1 font-serif">
            {activeSlides.length}
          </p>
        </div>
        <div className="bg-white border border-gray-200 p-4 rounded-sm shadow-2xs col-span-2 sm:col-span-1">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
            Drafts / Hidden
          </span>
          <p className="text-2xl font-bold text-gray-600 mt-1 font-serif">
            {inactiveSlides.length}
          </p>
        </div>
      </div>

      {/* Slide Cards List */}
      {initialSlides.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-sm p-10 sm:p-12 text-center max-w-2xl mx-auto">
          <Sliders className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-lg font-serif font-semibold text-gray-900">
            No Custom Hero Slides in Database
          </h3>
          <p className="text-xs text-gray-500 max-w-md mx-auto mt-2 mb-6 leading-relaxed">
            The homepage is currently displaying the 3 built-in starter slides. Choose how you want to manage your slides:
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={handleSeedStarterSlides}
              disabled={seeding}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 text-xs font-semibold uppercase tracking-wider transition-colors rounded-sm shadow-xs cursor-pointer disabled:opacity-50"
            >
              <Download size={15} className="text-[var(--color-gold)]" />
              <span>{seeding ? "Importing..." : "Load 3 Starter Slides (Editable)"}</span>
            </button>
            <button
              onClick={handleCreate}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-[var(--color-charcoal)] hover:bg-[var(--color-gold)] text-white text-xs font-semibold uppercase tracking-wider transition-colors rounded-sm shadow-xs cursor-pointer"
            >
              <Plus size={15} />
              <span>Create Slide From Scratch</span>
            </button>
          </div>
          <p className="text-[11px] text-gray-400 mt-4">
            💡 <b>Load 3 Starter Slides</b> copies the 3 defaults into the database so you can edit their images, text, and buttons or delete them one by one.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {initialSlides.map((slide, idx) => (
            <div
              key={slide.id}
              className={`bg-white border rounded-sm overflow-hidden shadow-2xs transition-all flex flex-col ${
                slide.isActive ? "border-gray-200 hover:border-gray-300" : "border-gray-200/60 opacity-75"
              }`}
            >
              {/* Image Preview & Badges */}
              <div className="relative h-52 w-full bg-black overflow-hidden group">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                {/* Top status badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-black/70 text-amber-300 backdrop-blur-xs rounded-xs border border-amber-300/30">
                    Order #{slide.sortOrder ?? idx}
                  </span>

                  <button
                    onClick={() => handleToggleActive(slide)}
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full cursor-pointer transition-all shadow-sm ${
                      slide.isActive
                        ? "bg-emerald-500 text-white hover:bg-emerald-600"
                        : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                    }`}
                    title={slide.isActive ? "Click to set Draft" : "Click to set Live"}
                  >
                    {slide.isActive ? (
                      <>
                        <CheckCircle2 size={11} />
                        <span>Live</span>
                      </>
                    ) : (
                      <>
                        <EyeOff size={11} />
                        <span>Hidden</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  {slide.badgeText && (
                    <span className="text-[10px] uppercase tracking-widest text-[var(--color-gold)] font-medium block">
                      {slide.badgeText}
                    </span>
                  )}
                  <h3 className="font-serif text-lg font-bold leading-tight drop-shadow-md">
                    {slide.title}
                  </h3>
                  {slide.subtitle && (
                    <p className="text-xs text-gray-200 mt-0.5 line-clamp-1 font-light">
                      {slide.subtitle}
                    </p>
                  )}
                </div>
              </div>

              {/* Body Details */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                {slide.description ? (
                  <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                    {slide.description}
                  </p>
                ) : (
                  <p className="text-xs text-gray-400 italic">No description body provided.</p>
                )}

                {/* Action CTAs */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100 text-[11px]">
                  <div className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-100 text-gray-800 rounded-xs font-medium">
                    <span className="text-gray-400">Primary:</span>
                    <span className="font-semibold">{slide.ctaText || "Explore"}</span>
                    <span className="text-gray-400 font-mono text-[10px]">({slide.ctaLink})</span>
                  </div>

                  {slide.secondaryCtaText && (
                    <div className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-50 text-amber-900 rounded-xs font-medium border border-amber-100">
                      <span className="text-amber-600">Secondary:</span>
                      <span className="font-semibold">{slide.secondaryCtaText}</span>
                      <span className="text-amber-700 font-mono text-[10px]">({slide.secondaryCtaLink})</span>
                    </div>
                  )}
                </div>

                {/* Card Controls */}
                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                  <div className="text-[11px] text-gray-400">
                    ID: <span className="font-mono text-[10px]">{slide.id.slice(0, 8)}...</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEdit(slide)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-gray-700 hover:text-[var(--color-gold)] hover:bg-gray-100 rounded-xs transition-colors cursor-pointer"
                    >
                      <Edit2 size={13} />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => handleDeleteClick(slide)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-xs transition-colors cursor-pointer"
                    >
                      <Trash2 size={13} />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Slide Edit/Create Modal */}
      <HeroSlideModal
        slide={editingSlide}
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingSlide(null);
        }}
        onSuccess={() => {
          router.refresh();
        }}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={Boolean(slideToDelete)}
        title="Delete Hero Slide"
        message={`Are you sure you want to delete the hero slide "${slideToDelete?.title}"? This action cannot be undone.`}
        confirmText="Yes, Delete Slide"
        cancelText="Cancel"
        variant="danger"
        isLoading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setSlideToDelete(null)}
      />

      {/* Alert Error Modal */}
      <AlertModal
        isOpen={alertState.isOpen}
        title={alertState.title}
        message={alertState.message}
        type={alertState.type}
        onClose={() => setAlertState({ ...alertState, isOpen: false })}
      />
    </div>
  );
}
