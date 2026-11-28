import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2857 } from '../c28/c2857';
import { Component2858 } from '../c28/c2858';
import { Component2859 } from '../c28/c2859';

interface Item952<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode952 { Compact, Expanded, Hidden }

export interface Component952Props extends BaseProps {
  label?: string;
  initialMode?: Mode952;
  children?: ReactNode;
}

function computeItems952(seed: number, size: number): Item952[] {
  const items: Item952[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 816) % 997 });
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

export function Component952({ id, depth, className, onSelect, label = 'Component 952', initialMode = Mode952.Compact }: Component952Props) {
  const [mode, setMode] = useState<Mode952>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems952(816, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode952.Compact ? Mode952.Expanded : Mode952.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode952.Hidden) return null;

  return (
    <section className={classNames('component-952', className, mode === Mode952.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode952.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2857 id={id + '-2857'} depth={depth + 1} onSelect={onSelect} />
        <Component2858 id={id + '-2858'} depth={depth + 1} onSelect={onSelect} />
        <Component2859 id={id + '-2859'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
