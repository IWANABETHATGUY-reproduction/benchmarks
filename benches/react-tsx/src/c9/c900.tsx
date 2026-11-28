import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2701 } from '../c27/c2701';
import { Component2702 } from '../c27/c2702';
import { Component2703 } from '../c27/c2703';

interface Item900<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode900 { Compact, Expanded, Hidden }

export interface Component900Props extends BaseProps {
  label?: string;
  initialMode?: Mode900;
  children?: ReactNode;
}

function computeItems900(seed: number, size: number): Item900[] {
  const items: Item900[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 316) % 997 });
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

export function Component900({ id, depth, className, onSelect, label = 'Component 900', initialMode = Mode900.Compact }: Component900Props) {
  const [mode, setMode] = useState<Mode900>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems900(316, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode900.Compact ? Mode900.Expanded : Mode900.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode900.Hidden) return null;

  return (
    <section className={classNames('component-900', className, mode === Mode900.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode900.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2701 id={id + '-2701'} depth={depth + 1} onSelect={onSelect} />
        <Component2702 id={id + '-2702'} depth={depth + 1} onSelect={onSelect} />
        <Component2703 id={id + '-2703'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
