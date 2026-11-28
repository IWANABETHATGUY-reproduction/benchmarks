import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2038 } from '../c20/c2038';
import { Component2039 } from '../c20/c2039';
import { Component2040 } from '../c20/c2040';

interface Item679<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode679 { Compact, Expanded, Hidden }

export interface Component679Props extends BaseProps {
  label?: string;
  initialMode?: Mode679;
  children?: ReactNode;
}

function computeItems679(seed: number, size: number): Item679[] {
  const items: Item679[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 200) % 997 });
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

export function Component679({ id, depth, className, onSelect, label = 'Component 679', initialMode = Mode679.Compact }: Component679Props) {
  const [mode, setMode] = useState<Mode679>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems679(200, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode679.Compact ? Mode679.Expanded : Mode679.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode679.Hidden) return null;

  return (
    <section className={classNames('component-679', className, mode === Mode679.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode679.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2038 id={id + '-2038'} depth={depth + 1} onSelect={onSelect} />
        <Component2039 id={id + '-2039'} depth={depth + 1} onSelect={onSelect} />
        <Component2040 id={id + '-2040'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
