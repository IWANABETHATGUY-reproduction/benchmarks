import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component748 } from '../c7/c748';
import { Component749 } from '../c7/c749';
import { Component750 } from '../c7/c750';

interface Item249<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode249 { Compact, Expanded, Hidden }

export interface Component249Props extends BaseProps {
  label?: string;
  initialMode?: Mode249;
  children?: ReactNode;
}

function computeItems249(seed: number, size: number): Item249[] {
  const items: Item249[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 399) % 997 });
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

export function Component249({ id, depth, className, onSelect, label = 'Component 249', initialMode = Mode249.Compact }: Component249Props) {
  const [mode, setMode] = useState<Mode249>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems249(399, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode249.Compact ? Mode249.Expanded : Mode249.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode249.Hidden) return null;

  return (
    <section className={classNames('component-249', className, mode === Mode249.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode249.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component748 id={id + '-748'} depth={depth + 1} onSelect={onSelect} />
        <Component749 id={id + '-749'} depth={depth + 1} onSelect={onSelect} />
        <Component750 id={id + '-750'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
