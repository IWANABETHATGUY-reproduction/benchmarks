import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2107 } from '../c21/c2107';
import { Component2108 } from '../c21/c2108';
import { Component2109 } from '../c21/c2109';

interface Item702<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode702 { Compact, Expanded, Hidden }

export interface Component702Props extends BaseProps {
  label?: string;
  initialMode?: Mode702;
  children?: ReactNode;
}

function computeItems702(seed: number, size: number): Item702[] {
  const items: Item702[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 565) % 997 });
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

export function Component702({ id, depth, className, onSelect, label = 'Component 702', initialMode = Mode702.Compact }: Component702Props) {
  const [mode, setMode] = useState<Mode702>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems702(565, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode702.Compact ? Mode702.Expanded : Mode702.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode702.Hidden) return null;

  return (
    <section className={classNames('component-702', className, mode === Mode702.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode702.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2107 id={id + '-2107'} depth={depth + 1} onSelect={onSelect} />
        <Component2108 id={id + '-2108'} depth={depth + 1} onSelect={onSelect} />
        <Component2109 id={id + '-2109'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
