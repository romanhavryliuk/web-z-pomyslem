import {
  useEffect,
  type Dispatch,
  type RefObject,
  type SetStateAction,
} from 'react';

type UseDismissableOptions = {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  // Усе, що вважається «всередині» меню: панель, кнопка-перемикач, обгортка.
  insideRefs: RefObject<HTMLElement | null>[];
  // Куди повернути фокус після Escape — зазвичай кнопка, що відкрила меню.
  toggleRef: RefObject<HTMLElement | null>;
  // Закривати, коли фокус з клавіатури йде за межі меню (WAI-ARIA APG, disclosure navigation).
  shouldCloseOnFocusOut?: boolean;
};

// Спільна поведінка розкривних меню: Escape, клік поза меню, (опційно) вихід фокусу.
// Слухачі живуть лише поки меню відкрите.
export const useDismissable = ({
  isOpen,
  setIsOpen,
  insideRefs,
  toggleRef,
  shouldCloseOnFocusOut = false,
}: UseDismissableOptions) => {
  useEffect(() => {
    if (!isOpen) return;

    const isInside = (target: EventTarget | null) =>
      target instanceof Node &&
      insideRefs.some((ref) => ref.current?.contains(target));

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };

    const handleOutside = (event: Event) => {
      if (!isInside(event.target)) setIsOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handleOutside);
    if (shouldCloseOnFocusOut) {
      document.addEventListener('focusin', handleOutside);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handleOutside);
      document.removeEventListener('focusin', handleOutside);
    };
    // insideRefs — новий масив на кожен рендер, тож поки меню відкрите, слухачі
    // перепідписуються при рендері. Це дешево й рідко, а ref-и всередині стабільні.
  }, [isOpen, setIsOpen, insideRefs, toggleRef, shouldCloseOnFocusOut]);
};
