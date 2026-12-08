import React, { useState } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Modal } from '../src/components/Modal';

describe('Modal', () => {
  it('Escape 키를 누르면 onClose가 호출된다', () => {
    const onClose = vi.fn();
    render(
      <Modal isOpen onClose={onClose} title="테스트 모달">
        <button type="button">확인</button>
      </Modal>
    );

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('열릴 때 첫 포커스 가능 요소로 포커스를 이동하고 Tab/Shift+Tab을 다이얼로그 내부로 가둔다', () => {
    render(
      <Modal
        isOpen
        onClose={() => undefined}
        title="포커스 트랩"
        footer={<button type="button">확인</button>}
      >
        <button type="button">본문 버튼</button>
      </Modal>
    );

    const closeBtn = screen.getByRole('button', { name: 'Close modal' });
    const confirmBtn = screen.getByRole('button', { name: '확인' });

    expect(closeBtn).toHaveFocus();

    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(confirmBtn).toHaveFocus();

    fireEvent.keyDown(document, { key: 'Tab' });
    expect(closeBtn).toHaveFocus();
  });

  it('닫힐 때 이전에 포커스되어 있던 트리거 요소로 포커스를 복원한다', () => {
    function Harness() {
      const [open, setOpen] = useState(false);
      return (
        <div>
          <button type="button" onClick={() => setOpen(true)}>
            모달 열기
          </button>
          <Modal isOpen={open} onClose={() => setOpen(false)} title="복원 테스트">
            <p>내용</p>
          </Modal>
        </div>
      );
    }

    render(<Harness />);
    const trigger = screen.getByRole('button', { name: '모달 열기' });
    trigger.focus();
    expect(trigger).toHaveFocus();

    fireEvent.click(trigger);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Close modal' })).toHaveFocus();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });
});
