import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2737 } from '../c27/c2737';
import { Component2738 } from '../c27/c2738';
import { Component2739 } from '../c27/c2739';

interface Item912<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode912 { Compact, Expanded, Hidden }

export interface Component912Props extends BaseProps {
  label?: string;
  initialMode?: Mode912;
  children?: ReactNode;
}

function computeItems912(seed: number, size: number): Item912[] {
  const items: Item912[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 23) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component912({ id, depth, className, onSelect, label = 'Component 912', initialMode = Mode912.Compact }: Component912Props) {
  const [mode, setMode] = useState<Mode912>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems912(23, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode912.Compact ? Mode912.Expanded : Mode912.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode912.Hidden) return null;

  return (
    <section className={classNames('component-912', className, mode === Mode912.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode912.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2737 id={id + '-2737'} depth={depth + 1} onSelect={onSelect} />
        <Component2738 id={id + '-2738'} depth={depth + 1} onSelect={onSelect} />
        <Component2739 id={id + '-2739'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
