import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4840 } from '../c48/c4840';
import { Component4841 } from '../c48/c4841';
import { Component4842 } from '../c48/c4842';

interface Item1613<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1613 { Compact, Expanded, Hidden }

export interface Component1613Props extends BaseProps {
  label?: string;
  initialMode?: Mode1613;
  children?: ReactNode;
}

function computeItems1613(seed: number, size: number): Item1613[] {
  const items: Item1613[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 545) % 997 });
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

export function Component1613({ id, depth, className, onSelect, label = 'Component 1613', initialMode = Mode1613.Compact }: Component1613Props) {
  const [mode, setMode] = useState<Mode1613>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1613(545, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1613.Compact ? Mode1613.Expanded : Mode1613.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1613.Hidden) return null;

  return (
    <section className={classNames('component-1613', className, mode === Mode1613.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1613.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4840 id={id + '-4840'} depth={depth + 1} onSelect={onSelect} />
        <Component4841 id={id + '-4841'} depth={depth + 1} onSelect={onSelect} />
        <Component4842 id={id + '-4842'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
