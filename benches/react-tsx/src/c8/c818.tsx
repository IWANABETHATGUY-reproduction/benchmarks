import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2455 } from '../c24/c2455';
import { Component2456 } from '../c24/c2456';
import { Component2457 } from '../c24/c2457';

interface Item818<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode818 { Compact, Expanded, Hidden }

export interface Component818Props extends BaseProps {
  label?: string;
  initialMode?: Mode818;
  children?: ReactNode;
}

function computeItems818(seed: number, size: number): Item818[] {
  const items: Item818[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 314) % 997 });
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

export function Component818({ id, depth, className, onSelect, label = 'Component 818', initialMode = Mode818.Compact }: Component818Props) {
  const [mode, setMode] = useState<Mode818>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems818(314, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode818.Compact ? Mode818.Expanded : Mode818.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode818.Hidden) return null;

  return (
    <section className={classNames('component-818', className, mode === Mode818.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode818.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2455 id={id + '-2455'} depth={depth + 1} onSelect={onSelect} />
        <Component2456 id={id + '-2456'} depth={depth + 1} onSelect={onSelect} />
        <Component2457 id={id + '-2457'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
