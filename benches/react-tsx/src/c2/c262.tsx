import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component787 } from '../c7/c787';
import { Component788 } from '../c7/c788';
import { Component789 } from '../c7/c789';

interface Item262<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode262 { Compact, Expanded, Hidden }

export interface Component262Props extends BaseProps {
  label?: string;
  initialMode?: Mode262;
  children?: ReactNode;
}

function computeItems262(seed: number, size: number): Item262[] {
  const items: Item262[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 850) % 997 });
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

export function Component262({ id, depth, className, onSelect, label = 'Component 262', initialMode = Mode262.Compact }: Component262Props) {
  const [mode, setMode] = useState<Mode262>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems262(850, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode262.Compact ? Mode262.Expanded : Mode262.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode262.Hidden) return null;

  return (
    <section className={classNames('component-262', className, mode === Mode262.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode262.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component787 id={id + '-787'} depth={depth + 1} onSelect={onSelect} />
        <Component788 id={id + '-788'} depth={depth + 1} onSelect={onSelect} />
        <Component789 id={id + '-789'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
