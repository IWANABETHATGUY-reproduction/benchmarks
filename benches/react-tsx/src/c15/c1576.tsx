import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4729 } from '../c47/c4729';
import { Component4730 } from '../c47/c4730';
import { Component4731 } from '../c47/c4731';

interface Item1576<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1576 { Compact, Expanded, Hidden }

export interface Component1576Props extends BaseProps {
  label?: string;
  initialMode?: Mode1576;
  children?: ReactNode;
}

function computeItems1576(seed: number, size: number): Item1576[] {
  const items: Item1576[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 24) % 997 });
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

export function Component1576({ id, depth, className, onSelect, label = 'Component 1576', initialMode = Mode1576.Compact }: Component1576Props) {
  const [mode, setMode] = useState<Mode1576>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1576(24, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1576.Compact ? Mode1576.Expanded : Mode1576.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1576.Hidden) return null;

  return (
    <section className={classNames('component-1576', className, mode === Mode1576.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1576.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4729 id={id + '-4729'} depth={depth + 1} onSelect={onSelect} />
        <Component4730 id={id + '-4730'} depth={depth + 1} onSelect={onSelect} />
        <Component4731 id={id + '-4731'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
