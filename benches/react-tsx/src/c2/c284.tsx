import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component853 } from '../c8/c853';
import { Component854 } from '../c8/c854';
import { Component855 } from '../c8/c855';

interface Item284<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode284 { Compact, Expanded, Hidden }

export interface Component284Props extends BaseProps {
  label?: string;
  initialMode?: Mode284;
  children?: ReactNode;
}

function computeItems284(seed: number, size: number): Item284[] {
  const items: Item284[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 2) % 997 });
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

export function Component284({ id, depth, className, onSelect, label = 'Component 284', initialMode = Mode284.Compact }: Component284Props) {
  const [mode, setMode] = useState<Mode284>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems284(2, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode284.Compact ? Mode284.Expanded : Mode284.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode284.Hidden) return null;

  return (
    <section className={classNames('component-284', className, mode === Mode284.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode284.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component853 id={id + '-853'} depth={depth + 1} onSelect={onSelect} />
        <Component854 id={id + '-854'} depth={depth + 1} onSelect={onSelect} />
        <Component855 id={id + '-855'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
