import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4756 } from '../c47/c4756';
import { Component4757 } from '../c47/c4757';
import { Component4758 } from '../c47/c4758';

interface Item1585<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1585 { Compact, Expanded, Hidden }

export interface Component1585Props extends BaseProps {
  label?: string;
  initialMode?: Mode1585;
  children?: ReactNode;
}

function computeItems1585(seed: number, size: number): Item1585[] {
  const items: Item1585[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 896) % 997 });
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

export function Component1585({ id, depth, className, onSelect, label = 'Component 1585', initialMode = Mode1585.Compact }: Component1585Props) {
  const [mode, setMode] = useState<Mode1585>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1585(896, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1585.Compact ? Mode1585.Expanded : Mode1585.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1585.Hidden) return null;

  return (
    <section className={classNames('component-1585', className, mode === Mode1585.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1585.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4756 id={id + '-4756'} depth={depth + 1} onSelect={onSelect} />
        <Component4757 id={id + '-4757'} depth={depth + 1} onSelect={onSelect} />
        <Component4758 id={id + '-4758'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
