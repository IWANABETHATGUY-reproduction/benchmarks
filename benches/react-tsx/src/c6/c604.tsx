import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1813 } from '../c18/c1813';
import { Component1814 } from '../c18/c1814';
import { Component1815 } from '../c18/c1815';

interface Item604<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode604 { Compact, Expanded, Hidden }

export interface Component604Props extends BaseProps {
  label?: string;
  initialMode?: Mode604;
  children?: ReactNode;
}

function computeItems604(seed: number, size: number): Item604[] {
  const items: Item604[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 124) % 997 });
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

export function Component604({ id, depth, className, onSelect, label = 'Component 604', initialMode = Mode604.Compact }: Component604Props) {
  const [mode, setMode] = useState<Mode604>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems604(124, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode604.Compact ? Mode604.Expanded : Mode604.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode604.Hidden) return null;

  return (
    <section className={classNames('component-604', className, mode === Mode604.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode604.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1813 id={id + '-1813'} depth={depth + 1} onSelect={onSelect} />
        <Component1814 id={id + '-1814'} depth={depth + 1} onSelect={onSelect} />
        <Component1815 id={id + '-1815'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
