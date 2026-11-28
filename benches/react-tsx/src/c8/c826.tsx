import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2479 } from '../c24/c2479';
import { Component2480 } from '../c24/c2480';
import { Component2481 } from '../c24/c2481';

interface Item826<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode826 { Compact, Expanded, Hidden }

export interface Component826Props extends BaseProps {
  label?: string;
  initialMode?: Mode826;
  children?: ReactNode;
}

function computeItems826(seed: number, size: number): Item826[] {
  const items: Item826[] = [];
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

export function Component826({ id, depth, className, onSelect, label = 'Component 826', initialMode = Mode826.Compact }: Component826Props) {
  const [mode, setMode] = useState<Mode826>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems826(600, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode826.Compact ? Mode826.Expanded : Mode826.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode826.Hidden) return null;

  return (
    <section className={classNames('component-826', className, mode === Mode826.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode826.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2479 id={id + '-2479'} depth={depth + 1} onSelect={onSelect} />
        <Component2480 id={id + '-2480'} depth={depth + 1} onSelect={onSelect} />
        <Component2481 id={id + '-2481'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
