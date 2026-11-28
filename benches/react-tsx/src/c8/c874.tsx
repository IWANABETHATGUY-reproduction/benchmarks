import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2623 } from '../c26/c2623';
import { Component2624 } from '../c26/c2624';
import { Component2625 } from '../c26/c2625';

interface Item874<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode874 { Compact, Expanded, Hidden }

export interface Component874Props extends BaseProps {
  label?: string;
  initialMode?: Mode874;
  children?: ReactNode;
}

function computeItems874(seed: number, size: number): Item874[] {
  const items: Item874[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 195) % 997 });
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

export function Component874({ id, depth, className, onSelect, label = 'Component 874', initialMode = Mode874.Compact }: Component874Props) {
  const [mode, setMode] = useState<Mode874>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems874(195, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode874.Compact ? Mode874.Expanded : Mode874.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode874.Hidden) return null;

  return (
    <section className={classNames('component-874', className, mode === Mode874.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode874.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2623 id={id + '-2623'} depth={depth + 1} onSelect={onSelect} />
        <Component2624 id={id + '-2624'} depth={depth + 1} onSelect={onSelect} />
        <Component2625 id={id + '-2625'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
