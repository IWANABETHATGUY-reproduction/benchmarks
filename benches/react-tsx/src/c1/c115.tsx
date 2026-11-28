import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component346 } from '../c3/c346';
import { Component347 } from '../c3/c347';
import { Component348 } from '../c3/c348';

interface Item115<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode115 { Compact, Expanded, Hidden }

export interface Component115Props extends BaseProps {
  label?: string;
  initialMode?: Mode115;
  children?: ReactNode;
}

function computeItems115(seed: number, size: number): Item115[] {
  const items: Item115[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 720) % 997 });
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

export function Component115({ id, depth, className, onSelect, label = 'Component 115', initialMode = Mode115.Compact }: Component115Props) {
  const [mode, setMode] = useState<Mode115>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems115(720, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode115.Compact ? Mode115.Expanded : Mode115.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode115.Hidden) return null;

  return (
    <section className={classNames('component-115', className, mode === Mode115.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode115.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component346 id={id + '-346'} depth={depth + 1} onSelect={onSelect} />
        <Component347 id={id + '-347'} depth={depth + 1} onSelect={onSelect} />
        <Component348 id={id + '-348'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
