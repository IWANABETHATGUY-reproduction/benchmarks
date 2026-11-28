import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2074 } from '../c20/c2074';
import { Component2075 } from '../c20/c2075';
import { Component2076 } from '../c20/c2076';

interface Item691<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode691 { Compact, Expanded, Hidden }

export interface Component691Props extends BaseProps {
  label?: string;
  initialMode?: Mode691;
  children?: ReactNode;
}

function computeItems691(seed: number, size: number): Item691[] {
  const items: Item691[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 961) % 997 });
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

export function Component691({ id, depth, className, onSelect, label = 'Component 691', initialMode = Mode691.Compact }: Component691Props) {
  const [mode, setMode] = useState<Mode691>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems691(961, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode691.Compact ? Mode691.Expanded : Mode691.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode691.Hidden) return null;

  return (
    <section className={classNames('component-691', className, mode === Mode691.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode691.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2074 id={id + '-2074'} depth={depth + 1} onSelect={onSelect} />
        <Component2075 id={id + '-2075'} depth={depth + 1} onSelect={onSelect} />
        <Component2076 id={id + '-2076'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
