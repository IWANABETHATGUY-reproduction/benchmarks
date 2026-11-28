import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component688 } from '../c6/c688';
import { Component689 } from '../c6/c689';
import { Component690 } from '../c6/c690';

interface Item229<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode229 { Compact, Expanded, Hidden }

export interface Component229Props extends BaseProps {
  label?: string;
  initialMode?: Mode229;
  children?: ReactNode;
}

function computeItems229(seed: number, size: number): Item229[] {
  const items: Item229[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 22) % 997 });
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

export function Component229({ id, depth, className, onSelect, label = 'Component 229', initialMode = Mode229.Compact }: Component229Props) {
  const [mode, setMode] = useState<Mode229>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems229(22, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode229.Compact ? Mode229.Expanded : Mode229.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode229.Hidden) return null;

  return (
    <section className={classNames('component-229', className, mode === Mode229.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode229.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component688 id={id + '-688'} depth={depth + 1} onSelect={onSelect} />
        <Component689 id={id + '-689'} depth={depth + 1} onSelect={onSelect} />
        <Component690 id={id + '-690'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
