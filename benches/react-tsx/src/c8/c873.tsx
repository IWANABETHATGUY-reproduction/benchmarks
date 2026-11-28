import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2620 } from '../c26/c2620';
import { Component2621 } from '../c26/c2621';
import { Component2622 } from '../c26/c2622';

interface Item873<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode873 { Compact, Expanded, Hidden }

export interface Component873Props extends BaseProps {
  label?: string;
  initialMode?: Mode873;
  children?: ReactNode;
}

function computeItems873(seed: number, size: number): Item873[] {
  const items: Item873[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 600) % 997 });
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

export function Component873({ id, depth, className, onSelect, label = 'Component 873', initialMode = Mode873.Compact }: Component873Props) {
  const [mode, setMode] = useState<Mode873>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems873(600, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode873.Compact ? Mode873.Expanded : Mode873.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode873.Hidden) return null;

  return (
    <section className={classNames('component-873', className, mode === Mode873.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode873.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2620 id={id + '-2620'} depth={depth + 1} onSelect={onSelect} />
        <Component2621 id={id + '-2621'} depth={depth + 1} onSelect={onSelect} />
        <Component2622 id={id + '-2622'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
