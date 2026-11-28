import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2044 } from '../c20/c2044';
import { Component2045 } from '../c20/c2045';
import { Component2046 } from '../c20/c2046';

interface Item681<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode681 { Compact, Expanded, Hidden }

export interface Component681Props extends BaseProps {
  label?: string;
  initialMode?: Mode681;
  children?: ReactNode;
}

function computeItems681(seed: number, size: number): Item681[] {
  const items: Item681[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 102) % 997 });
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

export function Component681({ id, depth, className, onSelect, label = 'Component 681', initialMode = Mode681.Compact }: Component681Props) {
  const [mode, setMode] = useState<Mode681>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems681(102, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode681.Compact ? Mode681.Expanded : Mode681.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode681.Hidden) return null;

  return (
    <section className={classNames('component-681', className, mode === Mode681.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode681.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2044 id={id + '-2044'} depth={depth + 1} onSelect={onSelect} />
        <Component2045 id={id + '-2045'} depth={depth + 1} onSelect={onSelect} />
        <Component2046 id={id + '-2046'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
